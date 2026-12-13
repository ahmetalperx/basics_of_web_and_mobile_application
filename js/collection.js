// ---------------------------------------------------------------------------------------------- //

const collection_grid = document.getElementById('collection-grid')

if (collection_grid && typeof works !== 'undefined') {

    const fragment = document.createDocumentFragment()

    const frame_classes = 'relative z-10 inline-flex items-center justify-center max-w-[90%] overflow-hidden bg-[var(--frame-bg-color)] border-[10px] border-solid border-[var(--frame-border-color)] [border-image-source:url(images/frame.svg)] [border-image-slice:32] [border-image-repeat:stretch] [border-image-width:10px] shadow-[0_0_0_1px_rgba(0,0,0,0.95),0_3px_6px_rgba(0,0,0,0.95),0_16px_28px_-6px_rgba(0,0,0,0.92),0_30px_48px_-10px_rgba(0,0,0,0.85),0_-1px_2px_rgba(255,220,160,0.14)] rounded-[1px] group-hover:max-w-full transition-[max-width,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]'
    const img_classes = 'relative z-10 max-w-full max-h-[calc(16rem*0.9-20px)] w-auto h-auto object-contain block group-hover:max-h-[calc(16rem-20px)] transition-[max-height] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]'
    const glaze_classes = 'pointer-events-none absolute inset-0 z-20 bg-[linear-gradient(175deg,rgba(255,244,225,0.08)_0%,transparent_38%,rgba(0,0,0,0.22)_100%)] shadow-[inset_0_3px_8px_rgba(0,0,0,0.82),inset_0_0_14px_rgba(0,0,0,0.56)]'

    works.forEach((work, idx) => {

        const article = document.createElement('article')

        article.className = 'cursor-pointer group'

        const figure = document.createElement('figure')

        figure.className = 'flex flex-col items-center gap-4'

        const stage = document.createElement('div')

        stage.className = 'relative h-64 w-full flex items-center justify-center'

        const spotlight = document.createElement('div')

        spotlight.className = 'pointer-events-none absolute -inset-4 rounded-full bg-[var(--spotlight-color)] blur-3xl opacity-30 group-hover:opacity-100 transition-opacity duration-500'

        const frame = document.createElement('div')

        frame.className = frame_classes

        const img = document.createElement('img')

        img.src = work.src
        img.alt = `${work.title} painting by ${work.artist}`
        img.className = img_classes

        if (idx >= 3) img.loading = 'lazy'

        const glaze = document.createElement('div')

        glaze.className = glaze_classes

        const caption = document.createElement('figcaption')

        caption.className = 'flex flex-col items-center gap-1 text-center'

        const title = document.createElement('h2')

        title.className = "text-[var(--text-color)] text-xl sm:text-2xl font-['Cormorant_Garamond'] font-medium text-balance"
        title.textContent = work.title

        const artist = document.createElement('p')

        artist.className = 'text-[var(--muted-text-color)] text-[11px] sm:text-xs tracking-[0.2em] uppercase'
        artist.textContent = work.artist

        frame.appendChild(img)
        frame.appendChild(glaze)

        stage.appendChild(spotlight)
        stage.appendChild(frame)

        caption.appendChild(title)
        caption.appendChild(artist)

        figure.appendChild(stage)
        figure.appendChild(caption)

        article.appendChild(figure)
        fragment.appendChild(article)

    })

    collection_grid.appendChild(fragment)

}

// ---------------------------------------------------------------------------------------------- //
