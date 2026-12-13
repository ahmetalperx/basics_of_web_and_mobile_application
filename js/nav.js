// ---------------------------------------------------------------------------------------------- //

const current_page = location.pathname.split('/').pop() || 'index.html'

document.querySelectorAll('#nav a').forEach(link => {

    if (link.getAttribute('href') === current_page) {

        link.classList.remove('text-[var(--secondary-text-color)]', 'border-transparent')

        link.classList.add('border-[var(--border-color)]', 'text-[var(--text-color)]')

    }

})

// ---------------------------------------------------------------------------------------------- //
