class Start extends Scene {
    create() {
        this.engine.setTitle(this.engine.storyData.Title); // TODO: replace this text using this.engine.storyData to find the story title
        this.engine.addChoice("Hello");
    }

    handleChoice() {
        this.engine.gotoScene(Location, this.engine.storyData.InitialLocation); // TODO: replace this text by the initial location of the story
    }
}

class Location extends Scene {
    create(key) {
        let locationData = this.engine.storyData.Locations[key]; // TODO: use `key` to get the data object for the current story location
        this.engine.show(locationData.Body); // TODO: replace this text by the Body of the location data
        
        if(locationData.Choices) { // TODO: check if the location has any Choices
            for(let choice of locationData.Choices) { // TODO: loop over the location's Choices
                this.engine.addChoice(choice.Text, choice); // TODO: use the Text of the choice
                // TODO: add a useful second argument to addChoice so that the current code of handleChoice below works
            }
        } else {
            this.engine.addChoice("The end.")
        }
    }

    handleChoice(choice) {
        if(choice) {
            this.engine.show("&gt; "+choice.Text);

            let sceneClass = Location;
            if (choice.Type == "Piano") {
                sceneClass = Piano;
            }
            
            if (choice.musicalKey) {
                this.engine.musicalKey = choice.musicalKey;
            }

            if (choice.requiredKey) {
                if (this.engine.musicalKey != choice.requiredKey) { //if in wrong key, go to the page that says you failed
                    this.engine.gotoScene(sceneClass, choice.Lockout);

                    return;
                }
            }

            this.engine.gotoScene(sceneClass, choice.Target);
        } else {
            this.engine.gotoScene(End);
        }
    }
}

class End extends Scene {
    create() {
        this.engine.show("<hr>");
        this.engine.show(this.engine.storyData.Credits);
    }
}

//me!!!!
class Piano extends Location {
    create(key) {
        let str = this.engine.storyData.Locations[key].Body;

        if (str.slice(str.length - 4) == '</u>') //if string ends in an underline (key)
            str = str.slice(0, str.length - 13);

        str += "<u>" + this.engine.musicalKey + "</u>";

        this.engine.storyData.Locations[key].Body = str;
        
        super.create(key);
    }
}

Engine.load(Start, 'myStory.json');