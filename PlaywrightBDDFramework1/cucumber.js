module.exports = 
{
  default: 
  {
    paths: ["features/**/*.feature"],
    require: 
    [
      "support/**/*.js",
      "pages/**/*.js",
      "steps/**/*.js"
    ],

    format: 
    [
      "progress",
      "html:reports/cucumber-report.html"
    ],

    formatOptions: 
    {
      snippetInterface: "async-await"
    },
    
    parallel: 1,
    publishQuiet: true
  }
};