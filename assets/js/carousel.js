
/**
 * @param {string} scrollerClass
 * @param {number} slideCount
 * @param {string} buttonAppendClass
 */

function carouseCustomeFeatured(scrollerClass, slideCount, buttonAppendClass) {

    const nextButton = document.createElement("button");
    nextButton.classList.add("next");
    const nextIcon = document.createElement("i");
    nextIcon.classList.add("ri-arrow-right-line");
    nextButton.append(nextIcon);

    const prevButton = document.createElement("button");
    prevButton.classList.add("prev");
    const prevIcon = document.createElement("i");
    prevIcon.classList.add("ri-arrow-left-line");
    prevButton.append(prevIcon);

    const scrollerWrapper = document.querySelector(`${scrollerClass}`);

    let currentOffset = 0;
    let steps = scrollerWrapper.clientWidth / slideCount;

    if (window.innerWidth < 500) {
        steps = scrollerWrapper.clientWidth;
    }

    prevButton.addEventListener("click", () => {
        if (currentOffset <= 0) {
            return;
        }

        currentOffset -= steps;

        scrollerWrapper.scroll({
            left: currentOffset,
            behavior: "smooth"
        })
    })

    nextButton.addEventListener("click", () => {
        currentOffset += steps;

        scrollerWrapper.scroll({
            left: currentOffset,
            behavior: "smooth",
        })
    })

    const appendWrapper = document.querySelector(buttonAppendClass);
    appendWrapper.append(nextButton, prevButton)

}

carouseCustomeFeatured(".programs-section .scroller", 3, ".programs-section")
carouseCustomeFeatured(".subjects-section .scroller", 6, ".subjects-section")
carouseCustomeFeatured(".master-section .scroller", 4, ".master-section")
carouseCustomeFeatured(".testimonial-section .scroller", 3, ".testimonial-section")