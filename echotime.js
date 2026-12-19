

    let selected = document.querySelectorAll(".selected");
    let aud = document.querySelector("audio");
    aud.volume = 0;
    console.log(selected);

    let stored = 0;

    let ele = selected[stored];
    activate(ele)
    function activate(element) {
        element.classList.add ("activated");

        element.addEventListener("click", function () {

         if (this.classList.contains("first")){
            aud.play();
         }

            let lineDiv = this.parentElement;
            for (let poem of lineDiv.querySelectorAll(".poem")){
                if (poem.nodeName === "SPAN"){
                poem.style.display = "inline";
             } else {
                poem.style.display = "block";
             }
            }

            stored++;
            if (selected[stored]){
            activate (selected[stored])
            }
            fadePrev(this);
         },{once:true});


    }

    aud.addEventListener("timeupdate", volTest);

    function volTest(){
      if (aud.volume < 0.7){
         aud.volume = aud.volume + .005;
      } else {
         console.log("removing");
         aud.removeEventListener("timeupdate", volTest);
      }
    }

    //fade all previous elements of clicked magic word
    function fadePrev(clicked){
      let divs = getPrev(clicked);
      console.log(clicked);
      console.log(divs.length)
      for (let d of divs){
         if(clicked.classList.contains("last")){
            fadeDiv(d,1);
         } else {
            fadeDiv(d);
         }
      }

    }

    ////reduce alpha channel of text color
    function fadeDiv(ele, amt=0.125){
      let colors = getTextRGB(ele);
      //colors = {r: 255, g: 0, b: 0, a: 1}
      //sets the color to the same RGB but A is A - 0.1
      ele.style.color = `rgba(${colors.r}, ${colors.g}, ${colors.b}, ${colors.a - amt})`;
      console.log(ele.style.color);
    }

    //this returns RGBA of the text color of an element function
    function getTextRGB(element) {
      //RGB
      const colorString = window.getComputedStyle(element).color;
      //regular expressions break my brain.
      //this turns rgba(255, 128, 0, 0.5) into ["255", "128", "0", "0.5"]
      //or rgb(255,0,0) to ["255", "0", "0", "1"];
      const channels = colorString.match(/[\d.]+/g);
      if (!channels) return null;

      //returns RGB + A=1 (full opacity if alpha isn't already set)
      return {
         r: Number(channels[0]),
         g: Number(channels[1]),
         b: Number(channels[2]),
         a: channels[3] !== undefined ? Number(channels[3]) : 1
      };
    }

    //what to fade
    function getPrev(clicked){
      //".line" div above the magic word span
      let parent = clicked.parentNode;

      //holds the divs before the current one
      let siblings = [parent];

      //the previous div
      let prev = parent.previousElementSibling;

      while(prev){
         //make sure prev is of the same type ("div")
         if (prev.tagName === parent.tagName){
            siblings.push(prev);
         }

         //switch prev to the previous sibling
         prev = prev.previousElementSibling;
      }
      //returns all of the divs before the clicked element
      console.log(siblings);
      return siblings.reverse();


    }

/*    for (let exa of selected){
        exa.addEventListener("click", function () {
            let lineDiv = this.parentElement;
            for (let poem of lineDiv.querySelectorAll(".poem")){
                if (poem.nodeName === "SPAN"){
                poem.style.display = "inline";
             } else {
                poem.style.display = "block";
             }
            }



         });*/