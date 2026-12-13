// ---------------------------------------------------------------------------------------------- //

const hero_stage = document.getElementById('hero-stage')
const hero_frame = document.getElementById('hero-frame')

if (hero_stage && hero_frame) {

    const preloaded = []

    const get_image = idx => {

        if (!preloaded[idx]) {

            const img = new Image()

            img.src = works[idx].src
            preloaded[idx] = img

        }

        return preloaded[idx]

    }

    let current_index = 0
    let random_deck = []

    const build_deck = exclude_index => {

        const indices = works.map((_, idx) => idx).filter(idx => idx !== exclude_index)
        let i = indices.length - 1

        while (i > 0) {

            const j = Math.floor(Math.random() * (i + 1))
            const temp = indices[i]

            indices[i] = indices[j]
            indices[j] = temp
            i -= 1

        }

        return indices

    }

    random_deck = build_deck(current_index)

    const initial_img = get_image(0)

    get_image(random_deck[0])

    const hero_canvas = document.getElementById('hero-canvas')
    const hero_title = document.getElementById('hero-title')
    const hero_artist = document.getElementById('hero-artist')
    const hero_caption = document.getElementById('hero-caption')

    let active_img = document.getElementById('hero-image-a')
    let next_img = document.getElementById('hero-image-b')

    const fit_frame = (img, instant = false) => {

        if (!img.naturalWidth || !img.naturalHeight) return

        const border = parseFloat(getComputedStyle(hero_frame).borderLeftWidth) * 2
        const max_width = hero_stage.clientWidth - border
        const max_height = hero_stage.clientHeight - border
        const ratio = Math.min(max_width / img.naturalWidth, max_height / img.naturalHeight)

        if (instant) hero_frame.classList.add('transition-none')

        hero_frame.style.width = Math.round(img.naturalWidth * ratio + border) + 'px'
        hero_frame.style.height = Math.round(img.naturalHeight * ratio + border) + 'px'

        if (instant) {

            hero_frame.offsetHeight
            hero_frame.classList.remove('transition-none')

        }

    }

    fit_frame({ naturalWidth: 960, naturalHeight: 1431 }, true)

    if (initial_img.complete) fit_frame(initial_img, true)
    else initial_img.onload = () => fit_frame(initial_img, true)

    window.addEventListener('resize', () => fit_frame(get_image(current_index), true))

    const cycle_duration = 3000
    const transition_duration = 500
    const caption_in_duration = 250
    const caption_start_delay = transition_duration - caption_in_duration

    const next_slide = async () => {

        if (document.hidden) {

            setTimeout(next_slide, cycle_duration)

            return

        }

        if (random_deck.length === 0) random_deck = build_deck(current_index)

        current_index = random_deck.shift()

        if (random_deck.length === 0) random_deck = build_deck(current_index)

        get_image(random_deck[0])

        const target = works[current_index]
        const ref_img = get_image(current_index)

        if (!ref_img.complete) {

            await new Promise(resolve => {

                ref_img.onload = resolve
                ref_img.onerror = resolve

            })

        }

        next_img.src = target.src
        next_img.alt = `${target.title} painting by ${target.artist}`

        try {

            await next_img.decode()

        } catch {}

        requestAnimationFrame(() => {

            requestAnimationFrame(() => {

                fit_frame(ref_img)

                hero_canvas.animate([
                    { filter: 'blur(0px)', transform: 'scale(1)' },
                    { filter: 'blur(12px)', transform: 'scale(1.05)' },
                    { filter: 'blur(0px)', transform: 'scale(1)' }
                ], { duration: transition_duration, easing: 'ease-in-out' })

                active_img.classList.remove('opacity-100')
                active_img.classList.add('opacity-0')

                next_img.classList.remove('opacity-0')
                next_img.classList.add('opacity-100')

                hero_caption.animate([
                    { opacity: 1, filter: 'blur(0px)' },
                    { opacity: 0, filter: 'blur(4px)' }
                ], { duration: caption_start_delay, easing: 'ease-in', fill: 'forwards' })

                setTimeout(() => {

                    hero_title.textContent = target.title
                    hero_artist.textContent = target.artist

                    hero_caption.animate([
                        { opacity: 0, filter: 'blur(4px)' },
                        { opacity: 1, filter: 'blur(0px)' }
                    ], { duration: caption_in_duration, easing: 'ease-out', fill: 'forwards' })

                }, caption_start_delay)

                setTimeout(() => {

                    const old_active = active_img

                    active_img = next_img
                    next_img = old_active

                    active_img.classList.remove('z-20')
                    active_img.classList.add('z-10')

                    next_img.classList.remove('z-10')
                    next_img.classList.add('z-20')

                    setTimeout(next_slide, cycle_duration - transition_duration)

                }, transition_duration)

            })

        })

    }

    setTimeout(next_slide, cycle_duration)

}

// ---------------------------------------------------------------------------------------------- //
