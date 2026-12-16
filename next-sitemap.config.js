/** @type {import('next-sitemap').IConfig} */
const config = {
  siteUrl: 'https://innovbros.com',
  generateRobotsTxt: true,
  generateIndexSitemap: false,
  exclude: ['/success'],
}

module.exports = config
