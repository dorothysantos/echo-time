

    const textFadeClicks = 6;
    const shadowFadeClicks = 20;
    //whichever is bigger gets stored here
    const maxFadeClicks = Math.max(textFadeClicks, shadowFadeClicks);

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

    // fade all previous elements of clicked magic word
    function fadePrev(clicked){
      let isLast = clicked.classList.contains("last");
      let divs = getPrev(clicked, isLast);
      for (let d of divs){
         if (isLast){
            fadeDiv(d, maxFadeClicks);
         } else {
            fadeDiv(d, 1);
         }
      }
    }

    // reduce alpha channel of text color and crt text shadow
    function fadeDiv(ele, steps = 1){
      if (!ele.dataset.rgb){
         let colors = getTextRGB(ele);
         //if no colors, nothing to do here
         if (!colors){
            return;
         }
         //sets attributes on the html to store rgb
         ele.dataset.rgb = `${colors.r}, ${colors.g}, ${colors.b}`;
      }

      //clicks is what's stored in the element or 0
      let clicks = Number(ele.dataset.clicks || 0);
      if (clicks >= maxFadeClicks){
         return;
      }

      clicks = Math.min(maxFadeClicks, clicks + steps);
      //stores clicks in the element attribute
      ele.dataset.clicks = clicks;

      //sets text color and shadow alphas
      let textAlpha = Math.max(0, (textFadeClicks - clicks) / textFadeClicks);
      let shadowAlpha = Math.max(0, (shadowFadeClicks - clicks) / shadowFadeClicks);
      ele.style.color = `rgba(${ele.dataset.rgb}, ${textAlpha})`;
      ele.style.textShadow = `0 0 0.2em currentColor, 1px 1px rgba(255, 0, 255, ${0.5 * shadowAlpha}), -1px -1px rgba(0, 255, 255, ${0.4 * shadowAlpha})`;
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

    // what to fade
    function getPrev(clicked, includeSelf = false){
      // ".line" div above the magic word span
      let parent = clicked.parentNode;

      // holds the divs before the current one
      let siblings = [];
      if (includeSelf){
         siblings.push(parent);
      }

      // the previous div
      let prev = parent.previousElementSibling;

      while(prev){
         // make sure prev is of the same type ("div")
         if (prev.tagName === parent.tagName){
            siblings.push(prev);
         }

         // switch prev to the previous sibling
         prev = prev.previousElementSibling;
      }
      // returns all of the divs before the clicked element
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