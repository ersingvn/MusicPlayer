class Music {
    constructor(title,singer,img,file) {
        this.title = title;
        this.singer = singer;
        this.img = img;
        this.file = file;
    }
    getName() 
    {
        return this.title + " by " + this.singer;
    }

}

const musicList = [
    new Music("Freed From Desire","Gala","1.jpg","1.mp3"),
    new Music("YArayarayara","BraziLianBoy","2.jpg","2.mp3"),
    new Music("adımı kalbine yaz","Tarkan","3.jpg","3.mp3"),
]