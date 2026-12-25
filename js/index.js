document.documentElement.classList.add("js");

document.addEventListener("DOMContentLoaded", function() {
  var homepage = document.getElementById("homepage");
  var projectHorizontal = document.getElementById("project-horizontal");
  var projectSlider = document.getElementById("project-slider");
  var imagesHomepage = [
    {src: 'web/1.jpg', width: 2488, height: 3175, blur: 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAgADgAN9AAD/2wBDAAgCAgICAgICAgICAgMDAwMDAwMDAwMDAwMDAwMEBAQDAwMDAwMDBAQEBAQEBAQEBAQEBAUFBQYGBQUHBwcICAr/xABqAAABBQEBAAAAAAAAAAAAAAAFBwMEBgIBAAEBAAAAAAAAAAAAAAAAAAAAABAAAQMDAgUEAgIDAQAAAAAAAQIDBAARBRIHBiGxQRMxFFIiFlFhYoEjQjIRAQAAAAAAAAAAAAAAAAAAAAD/wAARCABAADIDARIAAhIAAxIA/9oADAMBAAIRAxEAPwBS9w1BrBySfia5uW0V4GWB8FdKAE54uyUPzvg6eZUDQvj1cmPl3mjq06z1oAz7OI5MQ4Ge9wa3ilIcjJX/ANAd6AH8lAYk4spQkX701ImmO2s6737UAe4YmIxDwbKtKf1UZ55TgLqRzoAMy80lxPmQr0FBYWXkrd9uSSn0oAK/kZ/dRAlNhQAq247q28HKPr9D0r247KlYKUP6HpQAl/GCkSsi6XGdX3PP/NOcTw30y5KrX+6utAERosIbSGxo/imHlPMujVyBNADWYdkedaEqNqkOMMyElSwL2oAxhmfcNhLpvesxfPGlBDd7XoA5Ow8mPKDscEC9EQ6hTCQ8BqIoAhhUmw9fSpBaTegBVN0JHhwEpQ+CulY3USPx+Xf4K6UAJ1Pnsy58iO6oD7HrUHiFYZzLjqVlI1HrQB7MNxxKDKef81lxaXyHf/Vrc6AG3wlDiWUqNzauvvI9whRbPLvQA7Cx6zZQRrNai5X22l4C6e9AHZ0SQEpcS2rlUyJm8dMYCFhAKhQAO80j4KogYEMkm6KAFD3QdU5w/LB+Bpzj7Guz8Q+ywLkpNACUcaILcsgA3Kz1qw8QbSZLIanQ2nUCTQBX8RDWqOlRVe/aj3DGz2Y8h9zYJB5CgAZIwgVBUsNC9vW1WaZtvMRCUy22knTQBU2MOsw3S4k6efarNH2ryL2MdbUlKVEGgCptMWsGNV0ntVhh7M5ONIKlEEc70ABBJkAAWXVgO2Mi5/1poA//2Q=='},
    {src: 'web/2.jpg', width: 1350, height: 2000, blur: 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAgAA2ADXAAD/2wBDAAgCAgICAgICAgICAgMDAwMDAwMDAwMDAwMDAwMEBAQDAwMDAwMDBAQEBAQEBAQEBAQEBAUFBQYGBQUHBwcICAr/xACPAAACAwEBAAAAAAAAAAAAAAAFBwMEBgIAAQABBQEBAAAAAAAAAAAAAAAFAQADAgQGBxAAAQMDAQcDAwUBAQAAAAAAAQIDAAQFERIGByGxMRNBQggiYZFRcXIVYiQyUhEAAQMDAQUGBwADAQAAAAAAAQIAAwQRBQYSITEHsVFxIkFiclITFGEjFaGBQiQy/8AAEQgAQAArAwESAAISAAMSAP/aAAwDAQACEQMRAD8Ab6npC/UaEKVJW0i5Do2VWD7drWm/+lgTGb6d6t22Ye7VDk9fzFShSuAZjQOi4c+r8psGyQHjzmc/Xji9e5d6VPV5H3EUVb7itsFuqQlSxx+sECnk+EvtafkvjDGFKUP49e2ntYeTWqheym2ze6POO8j7iKKn39bXqfb7rzgBUPzOK+nk+FT7HM8p8TR0U0qSCUpJ/jMfMT2hhqXV8006EBXEtwNVbboCkKBme3Rba1O0FmpnqlzUopGczjCCDYufPUiKOtmiRwCiGaBu4qGczQoWfMPR9wSEVGQDmQXaOVo+a1/Sw4c+DIbo/ppXTn0mWg3rT3t0wvInvaSGwLcnAtce5DaY0t4U1wPXr+sE+5q4le0rqdXQnnOw5J4oVEJXY+T2ciKa+O2rdjEa1Urya6vSFEhh03zvO69KftKVC8kpyVQ3+u+XHs3L0ToI3WYWomkSTvd6uAXLvm6qW42AAOI5yozUf6GgD6hzgrVtOIcXVK9Cujvr38eFqz6FdGuBkXJWxA/EOrk03T/90W7/AGDaW4GpV/C0uT6RItwzmmy0n7U8p51qY3yNR7z1ddQq2q+o9yn0eL3U0ftDWhTswIH2D2Cak6RIUPfFPHxM7bkuW369P4o3jn0nlAt03l0T1G8krwSk+fpL0YvMgfcNKBVp479oblG4ty22TZrb3G13c2qqk56KPOVN91Uq57SVdQ1lQKzznofIqn2cOhVuLfJXKUkGHhQuRINh5sTqnxSKb1GbzqFmJo6jHmQtd1B4gzoZorjg39fSyp8MiT/ljKqM3LlmhueDu0jwNWwM+tPOQW5xZrabP/tPOB+Zqvl4Or9h6OnNyqiTgqnZUP8AyWumIb1se7zDn0zCkViO9tbcc7os9IP6JkO5atbTaqQagPinz9J51mlbVZMfUerTKL2qqU+o9WZphaJPc7QpshPc9ch/4p4+JAisb0J+SekibatbB4iofccQpOo9J59tSAXJJTxgLSWsO5QdZVEJPFpMfCWA20szLz63FoySZa2j0vulJAhvSWZq6KBCYZlJt2EvLgpthAY/NI2piSA7ZaPaWWAesbAJwMQi/awTwxxh2m1rmorWmWR3vBDWeF5FopimxG9uekN2OprAXHm9BxhQhS32sIdSSJJrnWdfW45cEyr3Dw6klTNAoFzado4/qUrRfi74FC4JUspsTeLhZKZlCFqISBO7JRo7YKhwAgapWqSVavu3UICVmzJoFkgNIlbQBLJp3mXAJAyeEpKpafUeEp4mvia7uxt//9k='},
    {src: 'web/3.jpg', width: 1350, height: 1820, blur: 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAgAQ4BC1AAD/2wBDAAgCAgICAgICAgICAgMDAwMDAwMDAwMDAwMDAwMEBAQDAwMDAwMDBAQEBAQEBAQEBAQEBAUFBQYGBQUHBwcICAr/xABrAAACAwEBAQAAAAAAAAAAAAADAQQFAAYCBwEBAQEAAAAAAAAAAAAAAAAAAAECEAACAQQCAgICAwEAAAAAAAABAgADBBEFEiEGQTFhE4FRFkIHEQEBAQEBAQEAAAAAAAAAAAAAAREhMRJB/8AAEQgAQAAvAwESAAISAAMSAP/aAAwDAQACEQMRAD8A+5KszuKa5MyKGQIC52SojHMACmqgOMiUuw8ouU2Qo0365RkWQNXYwe8wWou2r21NnPZAkyADcZoyAPLLG8AFccQhLRXi86LDPqAFb5JuKdqr0qfzgyD5X+a3u2ODUWJNWeBUNNiw2LV7kHjyyD+469zavbOCoDY/cB+9NifQ/wCia+0alRFZesDE5jWBtt5abMcuHL7/AJk+VNiT132i3dLa261aZzkSP4tYUtTY01Lf5HzIKJ7dwa39NyVDCAAdp5FZ2Z/HUqAQO68TTYOahLZjCXAAv6dttVZ6eGzD6bQNboab8sAyznqW6Cq/qbGtUZh0c9S6r69KZHQlRPlXP63wsa/erfUqagsfmX1fVpyp1APcqGYCWWuapbJyPqSLJeFJR9QAFS1a0c9mHeAGwCPUQfEEmga0wPgYmFSC8AK9os2OIhej6gB4pW4KqGE9lsGADVQowIueYAZjExgB/9k='},
    {src: 'web/4.jpg', width: 1350, height: 2000, blur: 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAgAA2ADXAAD/2wBDAAgCAgICAgICAgICAgMDAwMDAwMDAwMDAwMDAwMEBAQDAwMDAwMDBAQEBAQEBAQEBAQEBAUFBQYGBQUHBwcICAr/xABhAAEBAQEAAAAAAAAAAAAAAAABAAIHAQEBAQAAAAAAAAAAAAAAAAAAAQIQAAIDAQADAAMBAAAAAAAAAAEAEQIhEgMxE/BxUSIRAQEBAQEBAQAAAAAAAAAAAAABMRECEiH/wAARCABAACsDARIAAhIAAxIA/9oADAMBAAIRAxEAPwDjQGJMB0MgtLG2ICJq6UHSmpgN6CAl4QZKUshbiW9IDfUDEAr1q5Pk2JQktVW/gUBAIYhOwgFb0pIhATWeoxI/0gWnpgKoQHJNyXQGIJgpIIYyEBP0H2nR6hAvzDaYljohCeVk4PHNnXiHKD1ietXP6dSEAgBCimICYzYBbAAIBmBMrhQdoDR1xiFl6gGDWNJQXRdBvkfyUA//2Q=='},
    {src: '5.jpg', width: 1080, height: 1600, blur: 'data:image/jpeg;base64,/9j/2wBDAAgCAgICAgICAgICAgMDAwMDAwMDAwMDAwMDAwMEBAQDAwMDAwMDBAQEBAQEBAQEBAQEBAUFBQYGBQUHBwcICAr/xAB8AAACAwEBAQAAAAAAAAAAAAACBAMGBQcBAAEBAQEBAAAAAAAAAAAAAAAAAAECAxAAAQQBAgQBCQkBAAAAAAAAAQIEAwAFEQYSIQcxMkEzUWEiQiMIFCQVksGxcdFiUjURAQEAAgMBAQEAAAAAAAAAAAABEQISMSFhE1H/wAARCABAACsDARIAAhIAAxIA/9oADAMBAAIRAxEAPwC8dNo0DEN+BQVyF+6WRKRhWwV/kd71325VGZrZFayEU0JHKhJqXZ4EmmlIoXMjNuQ8FPhFC8kQvouKCQeo03KfhK5a8qnYt2RXchhVreuVelZrztX2mb4Q8V1N/DAltyPZ62kGLjVDoEhOtW28pScGEI78H5XJLlu9JfO3m4usW3dvO1NnbyKNSfISLQut2xt1ZXOOnTNE5QSdNNaylnpZkm0XVPzEbQI/6MH4heP5LZ29GcoQQ6Gp07qt5Rmy5ONWbR2KL5hdoyLCU5CE6/2F5XtjptvZ6uFfA5PMHuq6zPiSVJrhbvHacNvHHZ7Hl20lTIkp15G4PSLB5XB7ZS3fhYWEeX9rYTxNktzTr/eDKJ44jUBqlZHkuLmUOjlXxAV503U1uO0/Spyn8Xi2en08r7DQKlHMpFn2DiZGOLgik7hIsmuPFlXa5L8G/wBtNHoUZIUKJ9Qr4baiuIzc5WxV9z9OmCp41hujxD3R/F3c6yCloOnY62XSKkpildqbHYNm8Sg3R2Hui6mFCPp0AachZjCmaI3GPjbNFpjSE+yf0s76LjhWkeiwJ2siq5VEv3i70Snzhrz7bTiV44kA8SyaDNXjDu0JJfoohKdTpSw8CmkCUmjUva3o8mQaWJM3K0ZvZYjy5B1oZOXU0AkwcxCdDY8avhKQKNhfIdWriTRSv2RYGsMgUzQVE6CnxCheKcvr/9k='}
  ];

  if (homepage) {
    var img = document.createElement('img');
    var i = Math.floor(Math.random() * (imagesHomepage.length - 0.5));
    var wrapper = document.createElement("span");
    wrapper.className = "blur-up";
    wrapper.style.backgroundImage = "url(" + imagesHomepage[i].blur + ")";
    img.width = imagesHomepage[i].width;
    img.height = imagesHomepage[i].height;
    img.src = imagesHomepage[i].src;
    wrapper.appendChild(img);
    homepage.appendChild(wrapper);
  }

  if (projectSlider) {
    var current = 0;
    var ul = document.getElementById("project-slider-ul");
    var items = document.querySelectorAll("#project-slider-ul li");
    var arrowLeft = document.querySelector(".arrow-left");
    var arrowRight = document.querySelector(".arrow-right");

    ul.addEventListener("click", function() {
      if (current == items.length - 1) {
        items[current].classList.remove("active");
        items[0].classList.add("active");
        current = 0;
      } else {
        items[current].classList.remove("active");
        items[current + 1].classList.add("active");
        current = current + 1;
      }
    });

    arrowLeft.addEventListener("click", function() {
      if (current == 0) {
        items[0].classList.remove("active");
        items[items.length - 1].classList.add("active");
        current = items.length - 1;
      } else {
        items[current].classList.remove("active");
        items[current - 1].classList.add("active");
        current = current - 1;
      }
    });

    arrowRight.addEventListener("click", function() {
      if (current == items.length - 1) {
        items[current].classList.remove("active");
        items[0].classList.add("active");
        current = 0;
      } else {
        items[current].classList.remove("active");
        items[current + 1].classList.add("active");
        current = current + 1;
      }
    });
  }

  // window.addEventListener("resize", handleResize);

  // var img = document.querySelectorAll('img');
  // var int = setInterval(function() {
  //   if (img[img.length - 1].getBoundingClientRect().width) {
  //     clearInterval(int);
  //     handleResize();
  //   }
  // }, 100);

  // function handleResize() {
  //   var wWidth = window.innerWidth;
  //   if (projectHorizontal && wWidth > 600) {
  //     var img = document.querySelectorAll('img');
  //     var sliderWidth = 0;

  //     var int = setInterval(function() {
  //       if (img[img.length - 1].getBoundingClientRect().width) {
  //         clearInterval(int);

  //         for (var i = img.length - 1; i >= 0; i--) {
  //           var imgWidth = img[i].getBoundingClientRect().width;
  //           sliderWidth = sliderWidth + imgWidth + 60;
  //         }
  //         projectHorizontal.style.width = sliderWidth + 'px';
  //       }
  //     }, 100);
  //   } else {
  //     projectHorizontal.style.width = 'auto';
  //   }
  // }
  handleResize();

  function handleResize() {
    var wWidth = window.innerWidth;
    if (projectHorizontal && wWidth > 600) {
      var img = document.querySelectorAll('img');

      var int = setInterval(function() {
        var sliderWidth = 0;
        for (var i = img.length - 1; i >= 0; i--) {
          var imgWidth = img[i].getBoundingClientRect().width;
          console.log(imgWidth);
          sliderWidth = sliderWidth + imgWidth;
        }
        projectHorizontal.style.width = sliderWidth + 262 + 'px';
      }, 1000);
    }
  }
});

document.addEventListener("DOMContentLoaded", function() {
  document.querySelectorAll(".video-wrapper").forEach(function(wrapper) {
    var video = wrapper.querySelector("video");
    var button = wrapper.querySelector(".video-play");

    button.addEventListener("click", function() {
      if (video.paused) {
        video.play();
      } else {
        video.pause();
      }
    });
    video.addEventListener("play", function() {
      wrapper.classList.add("playing");
      button.setAttribute("aria-label", "Pause video");
    });
    video.addEventListener("pause", function() {
      wrapper.classList.remove("playing");
      button.setAttribute("aria-label", "Play video");
    });
  });
});

// fade the full image in over its blurred preview
document.addEventListener("DOMContentLoaded", function() {
  document.querySelectorAll(".blur-up img").forEach(function(img) {
    function reveal() {
      img.classList.add("loaded");
    }
    function decodeAndReveal() {
      if (img.decode) {
        img.decode().then(reveal, reveal);
      } else {
        reveal();
      }
    }
    if (img.complete && img.naturalWidth) {
      img.style.transition = "none";
      reveal();
    } else {
      img.addEventListener("load", decodeAndReveal);
      img.addEventListener("error", reveal);
    }
  });
});
