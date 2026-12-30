document.documentElement.classList.add("js");

document.addEventListener("DOMContentLoaded", function() {
  var homepage = document.getElementById("homepage");
  var projectHorizontal = document.getElementById("project-horizontal");
  var projectSlider = document.getElementById("project-slider");
  var imagesHomepage = [
    {src: 'web/1.jpg', width: 2488, height: 3175, blur: 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAgADgAN9AAD/2wBDAAgCAgICAgICAgICAgMDAwMDAwMDAwMDAwMDAwMEBAQDAwMDAwMDBAQEBAQEBAQEBAQEBAUFBQYGBQUHBwcICAr/xABqAAABBQEBAAAAAAAAAAAAAAAFBwMEBgIBAAEBAAAAAAAAAAAAAAAAAAAAABAAAQMDAgUEAgIDAQAAAAAAAQIDBAARBRIHBiGxQRMxFFIiFlFhYoEjQjIRAQAAAAAAAAAAAAAAAAAAAAD/wAARCABAADIDARIAAhIAAxIA/9oADAMBAAIRAxEAPwBS9w1BrBySfia5uW0V4GWB8FdKAE54uyUPzvg6eZUDQvj1cmPl3mjq06z1oAz7OI5MQ4Ge9wa3ilIcjJX/ANAd6AH8lAYk4spQkX701ImmO2s6737UAe4YmIxDwbKtKf1UZ55TgLqRzoAMy80lxPmQr0FBYWXkrd9uSSn0oAK/kZ/dRAlNhQAq247q28HKPr9D0r247KlYKUP6HpQAl/GCkSsi6XGdX3PP/NOcTw30y5KrX+6utAERosIbSGxo/imHlPMujVyBNADWYdkedaEqNqkOMMyElSwL2oAxhmfcNhLpvesxfPGlBDd7XoA5Ow8mPKDscEC9EQ6hTCQ8BqIoAhhUmw9fSpBaTegBVN0JHhwEpQ+CulY3USPx+Xf4K6UAJ1Pnsy58iO6oD7HrUHiFYZzLjqVlI1HrQB7MNxxKDKef81lxaXyHf/Vrc6AG3wlDiWUqNzauvvI9whRbPLvQA7Cx6zZQRrNai5X22l4C6e9AHZ0SQEpcS2rlUyJm8dMYCFhAKhQAO80j4KogYEMkm6KAFD3QdU5w/LB+Bpzj7Guz8Q+ywLkpNACUcaILcsgA3Kz1qw8QbSZLIanQ2nUCTQBX8RDWqOlRVe/aj3DGz2Y8h9zYJB5CgAZIwgVBUsNC9vW1WaZtvMRCUy22knTQBU2MOsw3S4k6efarNH2ryL2MdbUlKVEGgCptMWsGNV0ntVhh7M5ONIKlEEc70ABBJkAAWXVgO2Mi5/1poA//2Q=='},
    {src: 'amnion/web/19.jpg', width: 1080, height: 1600, blur: 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAgAA2ADXAAD/2wBDAAgCAgICAgICAgICAgMDAwMDAwMDAwMDAwMDAwMEBAQDAwMDAwMDBAQEBAQEBAQEBAQEBAUFBQYGBQUHBwcICAr/xACRAAACAwEBAQAAAAAAAAAAAAAFBgcDBAECAAEAAQUBAQAAAAAAAAAAAAAABQABAgQDBgcQAAEDAgQDBgYDAQAAAAAAAAECAwQABRIRBrEHITETCCKRQmEVoWIyUVIzckFxEQABAwIEAwcEAgMBAAAAAAABAAIDBBEFBhIhMXEHsSITUUFyMhRiYRVSIyWhkYH/wAARCABAACsDARIAAhIAAxIA/9oADAMBAAIRAxEAPwCaC5Vb7pQhRFSSb3iEkxdsuuy22/vWB/2kzjdxXu+lXuygAnrTtY53AIxkDJcGPu/tdYbJyQOKpZgx/wDWjinBd2ip6uo8xUPzu8jrNTym0lY86ECnk/iV21P0YwoxhznhXPEb5oJJnwi9nBS8b1Dz/mb8xUQReP8ArJchrtXXQCofmuJ+nk/i5dljPSjCKOjmlYQS1pP/ABG/Eb5hA6XO009QxgdxKmNqU26kKQoEUv8AB7WUnUVkiyJKypZSM864sgg2K3x+kZR1s0TOAcR/tHQbrLDqgzwMeTxCYsfvVQe5DnVcndJaE7pLzNewsOH2NVXR7DFdP0napQbvHNKmF5Wc0zzsUpOB5KNO8zqowr0prwnrQbvU3Iq1Q4nF0J3rr+imECpgL9/RXugtKP1uqyC59LjwUs6ND3EIQ3fhIe7TCjyofbZIKcRVRo4Z4Uem5VmpjI2sgFVNIwncrSvpQSUT+LY3WgAkeIb1jjysUpkZ+ob0JzVTCHDKp2/wd2Kee2+Hg1Wfsd2J8uyyS10IJPyCnlel/wAhF7gpa7vb6vgEQn9RtXjgArDp+F/RO1edZoN8SqPee1NmN2rEKg/c7tXU4MLUkXtHYnwxumnjH4CbkvHIc6qS54RVZJa6kly9vYYT5z9J2oPd+IcR2C+CrIlB2qdELzM5hKguKiO49R2pSfE8k0rhoKivvOTu01dLTi6KO9ZOP7zlz1RNkNZqBWd69E6D0+nB2Ot5JdE8UpKfBoY3yMabD1QjNvelcEsyvvUOFkGt8vLlirOwHmjlkquhqIbjgn+upZR3ZGn/ANQmtiJJW88Adc2RG3yAqdGGfrTvWezOuG5RMWYHaJ3oN1LPhYHV+ncPYo9W6mJmBVWlw+JSyrTn66Pb1W+V4WisZzUycCF4LDBH0J2qrgfNaTZIKcY+xP8AvtXnGOu1Vs/ucmxd2qrmP3FHKMWiZyClTttG3km1L3hHOqUS28KfGOn5rFJSSSVLfccbUgqPSvpLSkpUutqaIa2n8qVPs4LOd5DSlOe6Us8QNPR35Lji2wSSa2arCX3lAgUdyfi1VR07GwzPbyKrZem0RhC8e3nJIUsbj1yFLMjTEXM4UgUVkWgE8sudHKfN+NR20zPI5qlDXd3dU3OptNnWumnpDfihULSxckNFo4clA/OjNrs6UPoJFPnvN1fV4dJDM69wqeZ5mT07wfyrOWaVjqtr2X4p8uCSCdu6L6Cu9zsUNhtDiiEgfKrrBBQWU4gMgKBVTzJK8nzT1UYY91vNF4zpaAmgfraLokniZcUpAzPKsa4cfEazsUt1LUErBf/Z'},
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
