// ---------------------------------------------------------------------------------------------- //

const scroll_top = document.getElementById('scroll-top')
const scroll_progress = document.getElementById('scroll-progress')

if (scroll_top && scroll_progress) {

    const ring_length = 125.66

    const update_scroll = () => {

        const scrollable = document.documentElement.scrollHeight - window.innerHeight
        const ratio = scrollable > 0 ? Math.min(1, window.scrollY / scrollable) : 0

        scroll_progress.style.strokeDashoffset = ring_length * (1 - ratio)

        if (window.scrollY > 250) {

            scroll_top.classList.remove('opacity-0', 'translate-y-3', 'pointer-events-none')
            scroll_top.classList.add('opacity-100', 'translate-y-0', 'pointer-events-auto')

        } else {

            scroll_top.classList.add('opacity-0', 'translate-y-3', 'pointer-events-none')
            scroll_top.classList.remove('opacity-100', 'translate-y-0', 'pointer-events-auto')

        }

    }

    window.addEventListener('scroll', update_scroll, { passive: true })

    scroll_top.addEventListener('click', () => {

        window.scrollTo({ top: 0, behavior: 'smooth' })

    })

}

// ---------------------------------------------------------------------------------------------- //
