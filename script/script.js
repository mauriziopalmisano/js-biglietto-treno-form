'use strict';
const card_ticket = document.querySelector('#card_ticket');
const submit_btn = document.querySelector('#submit_btn');
const ticket_btn = document.querySelector('#ticket_button');
const form_biglietto = document.querySelector('#form_biglietto');
const tariffa_base = 0.21;
const prezzo_biglietto_bambino = 0;
const discount_for_minor = 0.2;
const discount_for_senior = 0.4;
let ticket_price;
let ticket_price_discounted;

function distance_validator(distance) {
    if (isNaN(distance)){
        distance = '';
        return alert('usare solo numeri per indicare la distanza del viaggio')
    }else if(distance < 1){
        return alert('la distanza del viaggio é troppo breve ti conviene camminare che ti fa bene');
    }else{
        return true;
    }
}

function d_none_toggle() {
    form_biglietto.classList.toggle('d-none');
    card_ticket.classList.toggle('d-none');
}

function ticket_filler(distance,price,name) {
    document.querySelector('#ticket_name').innerText =`${name}`;
    document.querySelector('#ticket_distance').innerText = `${distance}Km`;
    document.querySelector('#ticket_price').innerText = `${price}\u20AC`;

}


function price_calc(age, distance, name) {
    ticket_price = distance * tariffa_base;
    if (age === 'child' && distance_validator(distance)=== true) {
        return alert('i bambini sotto i 4 anni non pagano il biglietto');
    } else if (age === 'minor' && distance_validator(distance)=== true) {
        ticket_price_discounted = ticket_price - (ticket_price * discount_for_minor);
        const ticket_price_discounted_rounded = ticket_price_discounted.toFixed(2)
        d_none_toggle();
        return ticket_filler(distance, ticket_price_discounted_rounded,name);
    } else if (age === 'senior' && distance_validator(distance)=== true) {
        ticket_price_discounted = ticket_price - (ticket_price * discount_for_senior);
        const ticket_price_discounted_rounded = ticket_price_discounted.toFixed(2)
        d_none_toggle();
        return ticket_filler(distance, ticket_price_discounted_rounded, name);;
    } else if (distance_validator(distance)=== true){
        d_none_toggle();
        return ticket_filler(distance, ticket_price.toFixed(2), name);
    }

}

function info_collector(event) {
    event.preventDefault();
    const trip_distance = Number(document.querySelector('#trip_distance').value);
    const age_select = document.querySelector('#age_select').value;
    const name_passenger = document.querySelector('#name_passenger').value;
    price_calc(age_select, trip_distance, name_passenger);
}


form_biglietto.addEventListener('submit',info_collector);
ticket_btn.addEventListener('click', d_none_toggle);