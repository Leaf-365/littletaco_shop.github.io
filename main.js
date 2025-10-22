
const year = document.getElementById("year")
const thisYear = new Date().getFullYear()
year.setAttribute("year", thisYear)
year.textContent = thisYear
