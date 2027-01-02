import { chromium } from 'playwright-core'
import { mkdir } from 'node:fs/promises'

const demos = [
  ['mockforge', 'https://mockforge-dharshan.vercel.app/'],
  ['coding', 'https://mockforge-dharshan.vercel.app/#/coding'],
  ['rice', 'https://rice-mill-system-61l4.vercel.app/'],
  ['leads', 'https://prowider-test.vercel.app/request-service'],
  ['rentals', 'https://perundurai-rentals-3.onrender.com/'],
  ['orbit', 'https://frontend-chi-lake-35.vercel.app/'],
]
await mkdir('public/previews', { recursive: true })
const browser = await chromium.launch({ channel: 'chrome' })
try {
  await Promise.all(demos.map(async ([id, url]) => {
    // Each page gets a new signed-out browser context.
    const page = await browser.newPage({viewport: { width: 1280, height: 800 }, reducedMotion:'reduce'})
    try {
      const res = await page.goto(url, {waitUntil:'domcontentloaded', timeout:90000})
      if (!res?.ok()) throw Error(String(res?.status()))
      await page.waitForLoadState('load', {timeout:30000}).catch(() => {})
      await page.waitForTimeout(4500)
      const title = await page.title()
      console.log(id, title, (await page.locator('body').innerText()).length)
      if (/error|not found|404/i.test(title)) return
      await page.screenshot({path:'public/previews/'+id+'.jpg', quality:89, animations:'disabled'})
    } catch (err) { console.warn(id, err.message) }
    finally { await page.close() }
  }))
} finally { await browser.close() }
