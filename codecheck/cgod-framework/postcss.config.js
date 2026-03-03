module.exports = {
  plugins: [
    require('autoprefixer')({
      grid: true,
      flexbox: true,
      overrideBrowserslist: [
        '> 0.5%',
        'last 2 versions',
        'Firefox ESR',
        'not dead',
        'not IE 11'
      ]
    })
  ]
}