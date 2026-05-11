function showPage(pageId){

  let pages = document.querySelectorAll(".page");

  pages.forEach(page => {

    page.classList.remove("active");

  });

  document.getElementById(pageId).classList.add("active");
}

function showMonth(monthId){

  let months = document.querySelectorAll(".month-content");

  months.forEach(month => {

    month.classList.remove("active-month");

  });

  document.getElementById(monthId).classList.add("active-month");
}