const buttons = document.querySelectorAll('.tab-button');

const sections = document.querySelectorAll('.section');

buttons.forEach((button) => {

    button.addEventListener('click', () => {

        const target = button.dataset.target;

        buttons.forEach((btn) => btn.classList.remove('active'));

        sections.forEach((section) => section.classList.remove('active'));

        button.classList.add('active');

        document.getElementById(target).classList.add('active');

    });

});

