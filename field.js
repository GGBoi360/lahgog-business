// A field pressed on the homepage opens the form with that field chosen (/apply?field=…).
(function () {
  'use strict';
  const field = new URLSearchParams(location.search).get('field');
  const select = document.getElementById('category');
  const match = field && Array.from(select.options).find((option) => option.value && option.text === field);
  if (match) select.value = match.value;
})();
