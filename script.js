document.addEventListener("DOMContentLoaded", () => {
    gsap.registerPlugin(SplitText);

    const profileImageContainer = document.querySelector(".profile-images");
    const profileImages = document.querySelectorAll(".profile-images .img");
    const nameElements = document.querySelectorAll(".profile-names .name");
    const defaultName = document.querySelector(".name.default");
    const defaultHeading = defaultName.querySelector("h1");
    
    nameElements.forEach((nameElement) => {
        const heading = nameElement.querySelector("h1");
        const split = new SplitText(heading, { type: "chars" });
        split.chars.forEach((char) => {
            char.classList.add("letter");
        });
        
        if (!nameElement.classList.contains("default")) {
            gsap.set(nameElement.querySelectorAll(".letter"), { y: "100%" });
        }
    });

    const defaultLetters = defaultName.querySelectorAll(".letter");
    gsap.set(defaultLetters, { y: "0" });

    profileImages.forEach((img, index) => {
        const correspondingName = nameElements[index + 1];
        const letters = correspondingName.querySelectorAll(".letter");

        img.addEventListener("mouseenter", () => {
            gsap.to(defaultLetters, { 
                y: "-100%", 
                duration: 0.5, 
                ease: "power4.out",
                stagger: { each: 0.025 }
            });

            gsap.to(img, {
                width: 140,
                height: 140,
                duration: 0.5,
                ease: "power4.out"
            });

            gsap.to(letters, {
                y: "0%",
                ease: "power4.out",
                duration: 0.75,
                stagger: { each: 0.025, from: "center" }
            });
        });

        img.addEventListener("mouseleave", () => {
            gsap.to(img, {
                width: 70,
                height: 70,
                duration: 0.5,
                ease: "power4.out"
            });

            gsap.to(letters, {
                y: "100%",
                ease: "power4.out",
                duration: 0.5,
                stagger: { each: 0.025 }
            });

            gsap.to(defaultLetters, {
                y: "0%",
                ease: "power4.out",
                duration: 0.75,
                stagger: { each: 0.025 }
            });
        });
    });
});