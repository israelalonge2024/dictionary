const input = document.getElementById("field");
const search = document.getElementById("search");
const result = document.getElementById("result");

const myUrl = `https://api.dictionaryapi.dev/api/v2/entries/en/${input.value}`;

search.addEventListener("click", () => {
  const myUrl = `https://api.dictionaryapi.dev/api/v2/entries/en/${input.value}`;
  fetch(myUrl)
    .then((response) => {
      if (!response.ok) {
        throw new Error("Network response was not ok");
      }
      return response.json();
    })
    .then((data) => {
      if (data && data[0] && Array.isArray(data[0].meanings)) {
        const word = data[0].word || "";
        const phonetic = data[0].phonetic || "";
        const meanings = data[0].meanings;
        const partOfSpeech = meanings[0]?.partOfSpeech || "";
        const definition1 = meanings[0]?.definitions[0]?.definition || "";
        const definition2 = meanings[0]?.definitions[1]?.definition || "";

        result.innerHTML = `
      <h2>${word} <span>${phonetic}</span></h2>
      <p>${partOfSpeech}</p>
      <p>${definition1}</p>
      <p>${definition2}</p>
    `;
      } else {
        result.innerHTML = `<p>No definition found.</p>`;
      }
    })
    .catch((error) => {
      result.innerHTML = `<p>Error: ${error.message}</p>`;
      console.log("Error:", error);
    });
});
