const recognition =
    new (window.SpeechRecognition ||
         window.webkitSpeechRecognition)();

recognition.lang = "ja-JP";

recognition.onresult = function (event)
{
    const text =
        event.results[0][0].transcript;

    document.getElementById("result").innerText
        = text;
};

function startVoice()
{
    recognition.start();
}