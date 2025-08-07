<template>
    <div class="fitambarany">
        <div class="voalohany">
            <img src="C:/Users/Razafimanantsoa Toky/projetJS/izy.jpeg" class="vvv" alt="a">
            <p class="soratra">"Ajouter de nouveaux médecins en renseignant toutes les informations nécessaires, telles que le nom, les disponibilités et les tarifs"</p>
        </div>
            <div class="voalohany">
                <img src="C:/Users/Razafimanantsoa Toky/projetJS/vvv.jpg" class="vvv" alt="a">
                <p class="soratra">"Visualisez l'ensemble des médecins enregistré dans l'hôpital à travers une liste claire et organisée, facilitant la recherche et la consultation rapide."</p>
            </div>
                <div class="voalohany">
                    <img src="C:/Users/Razafimanantsoa Toky/projetJS/hopi.jpeg" class="vvv" alt="a">
                    <p class="soratra">"Effectuez toutes les actions nécessaires sur les données des médecins:ajoutez, modifiez, supprimez ou mettez à jours leurs informations facilement."</p>
                </div>
                    <div class="voalohany">
                        <img src="C:/Users/Razafimanantsoa Toky/projetJS/nnn.jpeg" class="vvv" alt="a">
                        <p class="soratra">"Accédez à des tableaux de bord dynamiques pour suivre les statistiques liées aux prestations médicales, mettant en avant les services les plus sollicités."</p>
                    </div>
    </div>
</template>


<style>
.fitambarany{
    display: flex;
    background-color:  #007bff;
    margin-top: 0.5%;
    border-radius: 10px;
    width:100%;
    height: 85%;
    padding-top: 0.5%;
}

.voalohany{
    background-color: white;
    width:22.5%;
    height: 96.8%;
    margin-left: 1.2%;
    border-radius: 15px;
    padding: 0.5%;
    transition: transform 0.3s ease;
}
.vvv{
    border-radius: 15px;
    
}
.soratra{
    font-style: italic;
    line-height: 1.3;
}
.voalohany:hover{
    cursor: pointer;
    transform: translateY(-10px);
    background-color:rgb(155, 155, 155);
}


</style>