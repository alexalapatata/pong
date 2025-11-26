const currentUserHist = localStorage.getItem('currentUser');
if (!currentUserHist) {
  window.location.href = 'login.html';
} else {
  const userData = JSON.parse(localStorage.getItem(currentUserHist));
  const img = document.getElementById('profilePicNav');
  if (img && userData.profilePic) img.src = userData.profilePic;
  const tbody = document.getElementById('gamesTableBody');
  if (userData.games && userData.games.length > 0) {
    userData.games.forEach(game => {
      const tr = document.createElement('tr');
      const dateCell = document.createElement('td');
      dateCell.textContent = game.date;
      const scoreCell = document.createElement('td');
      scoreCell.textContent = game.score;
      const statusCell = document.createElement('td');
      statusCell.textContent = game.status;
      tr.append(dateCell, scoreCell, statusCell);
      tbody.appendChild(tr);
    });
  } else {
    const tr = document.createElement('tr');
    const td = document.createElement('td');
    td.colSpan = 3;
    td.textContent = 'No hay partidas registradas.';
    tr.appendChild(td);
    tbody.appendChild(tr);
  }
}
