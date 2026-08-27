const https = require('https');

function searchWiki(letter) {
  const url = `https://es.wikipedia.org/w/api.php?action=query&list=categorymembers&cmpageid=152431&cmtitle=Categor%C3%ADa:Programaci%C3%B3n&cmlimit=500&format=json`;
  https.get(url, (res) => {
    let data = '';
    res.on('data', chunk => data += chunk);
    res.on('end', () => {
      const json = JSON.parse(data);
      console.log(json.query.categorymembers.map(c => c.title).slice(0, 10));
    });
  });
}
searchWiki('A');
