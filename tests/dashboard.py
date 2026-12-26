import os
from playwright.sync_api import sync_playwright
from pathlib import Path
with sync_playwright() as p:
 b=getattr(p,os.getenv('BROWSER','chromium')).launch(executable_path=os.getenv('BROWSER_PATH'))
 page=b.new_page(has_touch=True)
 errors=[]
 page.on('pageerror',lambda e: errors.append(str(e)))
 page.goto(Path('dist/index.html').resolve().as_uri())
 for w,h in [(320,568),(390,844),(412,915),(844,390),(768,1024),(1024,768),(1366,768),(1440,900)]:
  page.set_viewport_size(dict(width=w,height=h))
  assert page.locator('article').count()==page.evaluate('games.length') and page.evaluate('document.documentElement.scrollWidth<=innerWidth'),(w,errors)
  page.locator('article button').first.tap()
  page.get_by_text('Favourites',exact=True).tap()
  assert page.locator('article').count()==1
  page.locator('article button').first.tap()
  page.get_by_text('Show all games').tap()
  page.locator('input').fill('Тыква')
  assert page.locator('article a').get_attribute('href')=='https://tykva-v-basseyne.netlify.app'
  page.locator('input').fill('Затопленный лабиринт')
  assert page.locator('article a').get_attribute('href')=='https://flooded-maze.netlify.app'
  page.locator('input').fill('Весёлый лифт')
  assert page.locator('article a').get_attribute('href')=='https://funny-elevator.netlify.app'
  page.locator('input').fill('Funny Elevator')
  assert page.locator('article').count()==1
  assert page.locator('article a').get_attribute('href')=='https://funny-elevator.netlify.app'
  assert page.evaluate("document.querySelector('article canvas').getContext('2d').getImageData(96,43,1,1).data[3]")==255
  for query in ['Больница призраков', 'Больница с призраками', 'Hospital Ghost Escape']:
   page.locator('input').fill(query)
   assert page.locator('article').count()==1
   assert page.locator('article a').get_attribute('href')=='https://hospital-ghost-escape.netlify.app'
   assert page.locator('article small').inner_text()=='Horror · Больница призраков'
   assert page.evaluate("document.querySelector('article canvas').getContext('2d').getImageData(96,43,1,1).data[3]")==255
  page.locator('input').fill('')
  print('passed',w,h)
 page.route("https://**",lambda route: route.fulfill(body="Game stub",content_type="text/html"))
 page.locator("article a").first.tap()
 page.wait_for_url("https://jam-quests-floor-is-lava.netlify.app/")
 page.go_back()
 page.get_by_text("Recent",exact=True).tap()
 assert page.locator("article").count()==1
 b.close()
 assert not errors,errors
