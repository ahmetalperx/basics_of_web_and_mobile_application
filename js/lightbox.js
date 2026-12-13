// ---------------------------------------------------------------------------------------------- //

const lightbox = document.getElementById('lightbox')

if (lightbox) {

    const lightbox_frame = document.getElementById('lightbox-frame')
    const lightbox_img = document.getElementById('lightbox-img')
    const lightbox_target = lightbox_frame || lightbox_img
    const lightbox_title = document.getElementById('lightbox-title')
    const lightbox_artist = document.getElementById('lightbox-artist')

    const open_target = document.getElementById('collection-grid') || document

    open_target.addEventListener('click', e => {

        const card = e.target.closest('article.group')

        if (!card) return

        const img = card.querySelector('img')
        const title = card.querySelector('.font-medium')
        const artist = card.querySelector('.uppercase')

        lightbox_img.src = img.src
        lightbox_img.alt = img.alt
        lightbox_title.textContent = title.textContent
        lightbox_artist.textContent = artist.textContent

        lightbox.showModal()

    })

    if (!('closedBy' in HTMLDialogElement.prototype)) {

        const is_outside_img = e => {

            const rect = lightbox_target.getBoundingClientRect()

            return e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom

        }

        let pressed_outside = false

        lightbox.addEventListener('pointerdown', e => {

            pressed_outside = is_outside_img(e)

        })

        lightbox.addEventListener('pointerup', e => {

            if (pressed_outside && is_outside_img(e)) lightbox.close()

        })

    } else {

        lightbox.addEventListener('click', e => {

            if (!lightbox_target.contains(e.target)) lightbox.close()

        })

    }

}

// ---------------------------------------------------------------------------------------------- //
