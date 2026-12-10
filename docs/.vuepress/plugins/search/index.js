import { createRequire } from 'node:module'
import { searchPlugin } from '@vuepress/plugin-search'
import { getDirname, path } from 'vuepress/utils'

const __dirname = getDirname(import.meta.url)

const searchPluginDir = path.dirname(
  createRequire(import.meta.url).resolve('@vuepress/plugin-search')
)

export const headerSearchPlugin = (options) => ({
  ...searchPlugin(options),
  alias: {
    '@search-plugin/style': path.resolve(
      searchPluginDir,
      '../client/config.css'
    )
  },
  clientConfigFile: path.resolve(__dirname, './client.js')
})
