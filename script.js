const touche = [...document.querySelectorAll('.bouton')];
const listekeycode = touche.map(touche => touche.dataset.key);
const ecran = document.querySelector('.ecran');

document.addEventListener('keydown', (e) => {
    const valeur = e.key; 
    calculer(valeur);
});

document.addEventListener('click', (e) => {
    const boutonClique = e.target.closest('.bouton');
    if (boutonClique) {
        const valeur = boutonClique.dataset.key;
        calculer(valeur);
    }
});


const calculer = (valeur) => {
    if (listekeycode.includes(valeur)) {
        switch (valeur) {
            case 'Backspace': 
                ecran.textContent = "";
                break;
            case 'Enter': 
                try {
                    const calcul = eval(ecran.textContent);
                    ecran.textContent = calcul;
                } catch (erreur){
                    alert('Une erreur est survenue dans votre calcul : ' + erreur.message);
                    ecran.textContent = "Erreur";
                }
                break;
            default:
                const indexkeycode = listekeycode.indexOf(valeur);
                const touchePressee = touche[indexkeycode];
                ecran.textContent += touchePressee.innerHTML;
                break;
        }
    }
};

window.addEventListener('error', (e) =>{
    alert('une erreur est survenue dans votre calcul : '+ e.message )
})