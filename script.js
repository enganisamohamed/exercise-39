async function translateText() {
    const text = document.getElementById("text").value;
    const from = document.getElementById("from").value;
    const to = document.getElementById("to").value;

    if (text.trim() === "") {
        alert("Fadlan qor text");
        return;
    }

    try {
        const response = await fetch(
            `https://api.mymemory.translated.net/get?q=${text}&langpair=${from}|${to}`
        );

        const data = await response.json();

        document.getElementById("result").innerText =
            data.responseData.translatedText;

    } catch (error) {
        alert("Error translating text");
    }
}
