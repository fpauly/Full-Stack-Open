import { test, expect, describe, beforeEach } from '@playwright/test'

const login = async (page, username, password) => {
  await page.getByRole('link', { name: 'login' }).click()
  await page.getByLabel('username').fill(username)
  await page.getByLabel('password').fill(password)
  await page.getByRole('button', { name: 'login' }).click()
}

const createBlog = async (page, title, author, url) => {
  await page.getByRole('link', { name: 'create new' }).click()
  await page.getByLabel('title').fill(title)
  await page.getByLabel('author').fill(author)
  await page.getByLabel('url').fill(url)
  await page.getByRole('button', { name: 'create' }).click()
  // 创建成功后会跳回首页，等列表里出现这篇博客的链接
  await expect(page.getByRole('link', { name: `${title} ${author}` })).toBeVisible()
}

describe('blog app test', () => {
  beforeEach(async ({ page, request }) => {
    const resetResponse = await request.post('http://localhost:3018/api/testing/reset')
    expect(resetResponse.ok()).toBeTruthy()

    const addUserResponse = await request.post('http://localhost:3018/api/users', {
      data: {
        name: 'Fan Yin',
        username: 'fan',
        password: '123456',
      },
    })
    expect(addUserResponse.ok()).toBeTruthy()

    await page.goto('http://localhost:5173')
  })

  test('front page can be opened', async ({ page }) => {
    await expect(page.getByRole('heading', { name: 'Blogs' })).toBeVisible()
    await expect(page.getByRole('link', { name: 'login' })).toBeVisible()
  })

  describe('login', () => {
    test('succeeds with correct credentials', async ({ page }) => {
      await login(page, 'fan', '123456')

      await expect(page).toHaveURL('http://localhost:5173/')
      await expect(page.getByRole('button', { name: 'logout' })).toBeVisible()
      await expect(page.getByRole('link', { name: 'create new' })).toBeVisible()
    })

    test('fails with wrong credentials', async ({ page }) => {
      await login(page, 'fan', 'wrong')

      const errorDiv = page.locator('.error')
      await expect(errorDiv).toContainText('Wrong name or password')
      await expect(page.getByRole('button', { name: 'logout' })).not.toBeVisible()
    })
  })

  describe('when logged in', () => {
    beforeEach(async ({ page }) => {
      await login(page, 'fan', '123456')
      await expect(page.getByRole('button', { name: 'logout' })).toBeVisible()
    })

    test('a new blog can be created', async ({ page }) => {
      await createBlog(page, 'a blog created by playwright', 'mluukkai', 'playwright.dev')

      await expect(page).toHaveURL('http://localhost:5173/')
      await expect(page.getByText('a new blog a blog created by playwright by mluukkai added')).toBeVisible()
    })

    test('a blog can be liked', async ({ page }) => {
      await createBlog(page, 'a blog to like', 'mluukkai', 'playwright.dev')

      // 打开这篇博客自己的页面再点 like
      await page.getByRole('link', { name: 'a blog to like mluukkai' }).click()
      await expect(page.getByText('likes 0')).toBeVisible()

      await page.getByRole('button', { name: 'like' }).click()
      await expect(page.getByText('likes 1')).toBeVisible()
    })

    test('a blog can be deleted by its creator', async ({ page }) => {
      await createBlog(page, 'a blog to delete', 'mluukkai', 'playwright.dev')
      await page.getByRole('link', { name: 'a blog to delete mluukkai' }).click()

      // confirm 弹窗要在点击之前注册
      page.once('dialog', dialog => dialog.accept())
      await page.getByRole('button', { name: 'remove' }).click()

      await expect(page.getByText('blog deleted')).toBeVisible()
      await expect(page).toHaveURL('http://localhost:5173/')
      await expect(page.getByRole('link', { name: 'a blog to delete mluukkai' })).toHaveCount(0)
    })
  })
})