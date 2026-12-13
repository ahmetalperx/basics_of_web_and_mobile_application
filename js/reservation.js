// ---------------------------------------------------------------------------------------------- //

const form = document.getElementById('reservation-form')

if (form) {

    const full_name_input = document.getElementById('full-name')
    const email_input = document.getElementById('email')
    const visit_date_input = document.getElementById('visit-date')
    const time_slot_input = document.getElementById('time-slot')
    const ticket_tier_input = document.getElementById('ticket-tier')
    const guests_input = document.getElementById('guests')
    const monograph_input = document.getElementById('monograph')
    const estimated_total = document.getElementById('estimated-total')
    const feedback = document.getElementById('form-feedback')

    const today_str = new Date().toISOString().split('T')[0]

    visit_date_input.min = today_str

    const update_total = () => {

        const selected_option = ticket_tier_input.options[ticket_tier_input.selectedIndex]
        const unit_price = Number(selected_option.dataset.price || 75)
        const count = Math.min(4, Math.max(1, Number(guests_input.value) || 1))
        const monograph_cost = monograph_input.checked ? 45 : 0
        const total = unit_price * count + monograph_cost

        estimated_total.textContent = `\u20AC${total}`

        return total

    }

    ticket_tier_input.addEventListener('change', () => {

        if (ticket_tier_input.value === 'Private Vault') time_slot_input.value = '20:30 - 20:45'
        else if (time_slot_input.value === '20:30 - 20:45') time_slot_input.value = ''

        update_total()

    })

    time_slot_input.addEventListener('change', () => {

        if (time_slot_input.value === '20:30 - 20:45') {

            ticket_tier_input.value = 'Private Vault'
            update_total()

        }

    })

    guests_input.addEventListener('input', update_total)
    monograph_input.addEventListener('change', update_total)

    visit_date_input.addEventListener('click', () => {

        try {

            if (typeof visit_date_input.showPicker === 'function') visit_date_input.showPicker()

        } catch {

        }

    })

    visit_date_input.addEventListener('change', () => {

        if (!visit_date_input.value) return

        const picked_day = new Date(`${visit_date_input.value}T12:00:00`).getDay()

        if (picked_day === 0 || picked_day === 6) {

            if (ticket_tier_input.value === 'Weekday Pass') ticket_tier_input.value = 'Weekend Pass'

        } else if (picked_day >= 2 && picked_day <= 5) {

            if (ticket_tier_input.value === 'Weekend Pass') ticket_tier_input.value = 'Weekday Pass'

        }

        update_total()

    })

    const set_field_state = (el, is_invalid) => {

        if (is_invalid) {

            el.classList.remove('border-[var(--subtle-border-color)]')
            el.classList.add('border-[var(--border-color)]')

        } else {

            el.classList.remove('border-[var(--border-color)]')
            el.classList.add('border-[var(--subtle-border-color)]')

        }

    }

    const make_el = (tag, class_name, text = '') => {

        const el = document.createElement(tag)
        if (class_name) el.className = class_name
        if (text) el.textContent = text
        return el

    }

    const format_visit_date = iso_date => new Intl.DateTimeFormat('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' }).format(new Date(`${iso_date}T12:00:00`))

    const make_meta_cell = (label_text, value_text) => {

        const cell = make_el('div', 'flex flex-col gap-0.5')
        cell.appendChild(make_el('span', 'text-[10px] font-medium tracking-[0.16em] uppercase text-[var(--muted-text-color)]', label_text))
        cell.appendChild(make_el('span', 'text-xs sm:text-sm font-medium text-[var(--text-color)] tabular-nums', value_text))
        return cell

    }

    const render_error = message => {

        feedback.className = 'lg:col-span-12 p-4 sm:p-5 rounded-sm bg-[var(--secondary-bg-color)] border border-[var(--border-color)] flex items-center gap-3 text-sm text-[var(--text-color)] leading-relaxed'
        const icon = make_el('i', 'fa-solid fa-circle-exclamation text-[var(--border-color)] shrink-0')
        const copy = make_el('span', 'text-[var(--secondary-text-color)]', message)
        feedback.replaceChildren(icon, copy)

    }

    const render_pass = details => {

        feedback.className = 'lg:col-span-12 p-5 sm:p-6 xl:p-7 rounded-sm bg-[var(--secondary-bg-color)] border border-[var(--border-color)]/50 flex flex-col gap-5'

        const header = make_el('div', 'flex flex-wrap items-center justify-between gap-2')
        const status_wrap = make_el('div', 'flex items-center gap-2')
        status_wrap.appendChild(make_el('i', 'fa-solid fa-circle-check text-[var(--border-color)] text-sm'))
        status_wrap.appendChild(make_el('span', 'text-[11px] font-medium tracking-[0.18em] uppercase text-[var(--border-color)]', 'Timed Entry Confirmed'))
        const ref_badge = make_el('span', 'px-2.5 py-1 rounded-sm bg-[var(--background-color)] border border-[var(--subtle-border-color)] text-xs font-semibold tracking-[0.14em] text-[var(--text-color)] tabular-nums select-text', details.booking_ref)
        header.append(status_wrap, ref_badge)

        const main_row = make_el('div', 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 items-center gap-4')
        const guest_wrap = make_el('div', 'sm:col-span-2 lg:col-span-5 flex flex-col gap-0.5 min-w-0')
        guest_wrap.appendChild(make_el('p', 'font-[\'Cormorant_Garamond\'] text-2xl sm:text-3xl font-medium text-[var(--text-color)] leading-tight truncate', details.name_val))
        guest_wrap.appendChild(make_el('p', 'text-xs sm:text-sm text-[var(--secondary-text-color)]', `${details.guests_val}x ${details.tier_val}${details.book_note}`))

        const date_cell = make_meta_cell('Visit Date', format_visit_date(details.date_val))
        date_cell.classList.add('lg:col-span-3')
        const slot_cell = make_meta_cell('Entry Window', details.slot_val)
        slot_cell.classList.add('lg:col-span-2')

        const fee_wrap = make_el('div', 'sm:col-span-2 lg:col-span-2 flex sm:items-baseline lg:flex-col lg:items-end justify-between gap-1')
        fee_wrap.appendChild(make_el('span', 'text-[10px] font-medium tracking-[0.16em] uppercase text-[var(--muted-text-color)]', 'Total Fee'))
        fee_wrap.appendChild(make_el('span', 'text-xl sm:text-2xl font-semibold text-[var(--border-color)] tabular-nums shrink-0', `\u20AC${details.total}`))
        main_row.append(guest_wrap, date_cell, slot_cell, fee_wrap)

        const footer_note = make_el('div', 'pt-3 border-t border-dashed border-[var(--subtle-border-color)] flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--muted-text-color)]')
        const id_note = make_el('span', 'inline-flex items-center gap-1.5')
        id_note.appendChild(make_el('i', 'fa-solid fa-id-card text-[var(--border-color)]'))
        id_note.appendChild(document.createTextNode('Photo ID required at gate'))
        footer_note.append(id_note, make_el('span', 'text-[var(--secondary-text-color)] font-medium', 'Audio Guide Included'))

        feedback.replaceChildren(header, main_row, footer_note)

    }

    form.addEventListener('submit', e => {

        e.preventDefault()

        const name_val = full_name_input.value.trim()
        const email_val = email_input.value.trim()
        const date_val = visit_date_input.value
        const slot_val = time_slot_input.value
        const tier_val = ticket_tier_input.value
        const guests_val = Number(guests_input.value)

        const email_pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        const picked_day = date_val ? new Date(`${date_val}T12:00:00`).getDay() : null
        const is_closed_monday = picked_day === 1
        const is_night_slot = slot_val === '20:30 - 20:45'
        const is_night_allowed_day = picked_day === 5 || picked_day === 6

        const errors = []

        set_field_state(full_name_input, name_val.length < 2)
        if (name_val.length < 2) errors.push('Please enter your legal full name (at least 2 characters).')

        set_field_state(email_input, !email_pattern.test(email_val))
        if (!email_pattern.test(email_val)) errors.push('Please enter a valid email address.')

        set_field_state(visit_date_input, !date_val || date_val < today_str || is_closed_monday)
        if (!date_val || date_val < today_str) errors.push('Please select a valid upcoming visit date.')
        else if (is_closed_monday) errors.push('Mondays are closed for vault conservation. Please choose Tuesday through Sunday.')

        set_field_state(time_slot_input, !slot_val || (is_night_slot && picked_day !== null && !is_night_allowed_day) || (tier_val === 'Private Vault' && !is_night_slot))
        if (!slot_val) errors.push('Please choose an entry window.')
        else if (is_night_slot && picked_day !== null && !is_night_allowed_day) errors.push('The 20:30 Private Vault slot operates Fridays and Saturdays only.')
        else if (tier_val === 'Private Vault' && !is_night_slot) errors.push('Private Vault requires selecting the 20:30 entry window.')

        set_field_state(ticket_tier_input, (tier_val === 'Private Vault' && picked_day !== null && !is_night_allowed_day) || (tier_val === 'Student Pass' && (picked_day === 0 || picked_day === 6)))
        if (tier_val === 'Student Pass' && (picked_day === 0 || picked_day === 6)) errors.push('Student Pass quota is valid Tuesday through Friday.')

        set_field_state(guests_input, !Number.isInteger(guests_val) || guests_val < 1 || guests_val > 4)
        if (!Number.isInteger(guests_val) || guests_val < 1 || guests_val > 4) errors.push('Maximum 4 passes allowed per booking.')

        feedback.classList.remove('hidden')

        if (errors.length > 0) {

            render_error(errors[0])
            feedback.scrollIntoView({ behavior: 'smooth', block: 'nearest' })

            return

        }

        const total = update_total()
        const booking_ref = `REU-${Math.floor(1000 + Math.random() * 9000)}`
        const book_note = monograph_input.checked ? ' + Hardcover Monograph' : ''

        render_pass({ booking_ref, name_val, guests_val, tier_val, book_note, total, date_val, slot_val })
        feedback.scrollIntoView({ behavior: 'smooth', block: 'nearest' })

        form.reset()
        guests_input.value = '1'
        update_total()

    })

}

// ---------------------------------------------------------------------------------------------- //
