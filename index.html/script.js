const message = `Hi Nic, how was your day yesterday? maybe you were busy with school, so i didn’t want to disturb you. i hope everything went well and that you’re feeling okay today :3
btw, i’ve been thinking about what you gave me. honestly, i didn’t expect it at all, so it really surprised me. at the same time, i felt a little bad because it must have taken your time. you really didn’t have to do that, but i’m genuinely thankful.
and when you said in the letter that i might only see you as just another schoolmate, i don’t see you that way. i see you as a good person, and i truly appreciate your sincerity ^^
thank you for your kind words and wishes for my studies and my life. i truly wish you happiness and good things in return :3

happy valentine’s day, Dominic`;
function showLetter() {
  document.getElementById("introText").style.opacity = 0;
  document.querySelector(".btn").style.display = "none";

  setTimeout(() => {
    const letterBox = document.getElementById("letterBox");
    const typedText = document.getElementById("typedText");
    letterBox.style.display = "block";
    let i = 0;

    function typeWriter() {
      if (i < message.length) {
        typedText.innerHTML += message.charAt(i);
        i++;
        setTimeout(typeWriter, 60);
      }
    }

    typeWriter();
  }, 600);
}
