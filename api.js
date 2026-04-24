async function getLiveScore() {
  const apiKey = "YOUR_API_KEY"; // Replace with your CricAPI key
  const url = `https://api.cricapi.com/v1/currentMatches?apikey=${apiKey}&offset=0`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    if (data && data.data && data.data.length > 0) {
      const match = data.data[0]; // First live match
      const scoreInfo = match.score && match.score.length > 0 ? match.score[0] : null;

      document.getElementById("score-box").innerHTML = `
        <h2>${match.name}</h2>
        <p><strong>Status:</strong> ${match.status}</p>
        ${
          scoreInfo
            ? `<p><strong>Score:</strong> ${scoreInfo.inning} - ${scoreInfo.r}/${scoreInfo.w} (${scoreInfo.o} overs)</p>`
            : `<p>No score available yet.</p>`
        }
      `;
    } else {
      document.getElementById("score-box").innerHTML = "<p>No live matches right now.</p>";
    }
  } catch (error) {
    document.getElementById("score-box").innerHTML = "<p>Error fetching live score.</p>";
    console.error(error);
  }
}