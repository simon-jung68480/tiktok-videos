// video.js must define draw(t) and DUR (seconds). Optional EV = [[time,"name",value],...] for the sound.
window.jpg=t=>{g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';draw(t);return cv.toDataURL('image/jpeg',.93)};
window.info={dur:DUR,ev:typeof EV=='undefined'?[]:EV};window.ready=1;
