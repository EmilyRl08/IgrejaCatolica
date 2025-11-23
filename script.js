const container = document.querySelector("#cards-container");
const campoBusca = document.querySelector("#campoBusca");
const botaoBusca = document.querySelector("#botaoBusca");

// 1. NOVO: Seleciona o card de introdução (ADICIONE UM ELEMENTO COM ID="card-introducao" NO SEU HTML)
const cardIntroducao = document.querySelector("#card-introducao");

const dados = [

    {
        "nome": "Santo Antônio de Pádua",
        "descricao": "Franciscano conhecido por sua sabedoria, humildade e dons de pregação. Grande devoto dos pobres.",
        "padroeiro": "Dos casais, dos objetos perdidos e dos pobres",
        "ano": "1195–1231",
        "local": "Lisboa, Portugal",
        "link": "https://pt.wikipedia.org/wiki/Santo_Ant%C3%B3nio_de_Lisboa",
        "categoria": "santos",
        "dia_santo": "13 de Junho"
    },
    {
        "nome": "São Francisco de Assis",
        "descricao": "Fundador dos franciscanos e símbolo de amor à natureza, simplicidade e paz.",
        "padroeiro": "Dos animais, da ecologia e dos pobres",
        "ano": "1181–1226",
        "local": "Assis, Itália",
        "link": "https://pt.wikipedia.org/wiki/Francisco_de_Assis",
        "categoria": "santos",
        "dia_santo": "4 de Outubro"
    },
    {
        "nome": "Santa Teresa de Calcutá",
        "descricao": "Religiosa que dedicou sua vida aos mais pobres e doentes na Índia.",
        "padroeiro": "Dos missionários e da caridade",
        "ano": "1910–1997",
        "local": "Skopje, Macedônia do Norte",
        "link": "https://pt.wikipedia.org/wiki/Madre_Teresa_de_Calcut%C3%A1",
        "categoria": "santos",
        "dia_santo": "5 de Setembro"
    },
    {
        "nome": "São João Paulo II",
        "descricao": "Papa polonês que marcou a história da Igreja com seu carisma, defesa da paz e fé inabalável.",
        "padroeiro": "Da juventude e das famílias",
        "ano": "1920–2005",
        "local": "Wadowice, Polônia",
        "link": "https://pt.wikipedia.org/wiki/Papa_Jo%C3%A3o_Paulo_II",
        "categoria": "santos",
        "dia_santo": "22 de Outubro"
    },
    {
        "nome": "Santa Rita de Cássia",
        "descricao": "Conhecida como santa das causas impossíveis por sua vida de fé e perseverança.",
        "padroeiro": "Das causas impossíveis e das famílias",
        "ano": "1381–1457",
        "local": "Roccaporena, Itália",
        "link": "https://pt.wikipedia.org/wiki/Rita_de_C%C3%A1ssia",
        "categoria": "santos",
        "dia_santo": "22 de Maio"
    },
    {
        "nome": "São Judas Tadeu",
        "descricao": "Um dos doze apóstolos, lembrado pela força e coragem na evangelização.",
        "padroeiro": "Das causas desesperadas",
        "ano": "Século I",
        "local": "Galileia",
        "link": "https://pt.wikipedia.org/wiki/Judas_Tadeu",
        "categoria": "santos",
        "dia_santo": "28 de Outubro"
    },
    {
        "nome": "Santa Luzia",
        "descricao": "Virgem e mártir que dedicou sua vida a Cristo e se tornou símbolo de proteção aos olhos.",
        "padroeiro": "Da visão e dos enfermos",
        "ano": "283–304",
        "local": "Siracusa, Itália",
        "link": "https://pt.wikipedia.org/wiki/Luzia_de_Siracusa",
        "categoria": "santos",
        "dia_santo": "13 de Dezembro"
    },
    {
        "nome": "São Sebastião",
        "descricao": "Soldado romano martirizado, símbolo de fé e resistência.",
        "padroeiro": "Dos atletas e contra epidemias",
        "ano": "256–288",
        "local": "Narbonne, França",
        "link": "https://pt.wikipedia.org/wiki/Sebasti%C3%A3o_de_Narbona",
        "categoria": "santos",
        "dia_santo": "20 de Janeiro"
    },
    {
        "nome": "Santo Agostinho",
        "descricao": "Teólogo e filósofo, autor de obras que moldaram a doutrina cristã.",
        "padroeiro": "Dos estudiosos e filósofos",
        "ano": "354–430",
        "local": "Tagaste, Argélia",
        "link": "https://pt.wikipedia.org/wiki/Agostinho_de_Hipona",
        "categoria": "santos",
        "dia_santo": "28 de Agosto"
    },
    {
        "nome": "São Bento",
        "descricao": "Criador da Regra de São Bento e pai do monaquismo ocidental.",
        "padroeiro": "Da Europa e da proteção espiritual",
        "ano": "480–547",
        "local": "Nórcia, Itália",
        "link": "https://www.catedralgo.org.br/multimidias/noticias/261-saiba-quem-e-sao-bento-e-o-significado-de-sua-medalha",
        "categoria": "santos",
        "dia_santo": "11 de Julho"
    },
    {
        "nome": "Santa Cecília",
        "descricao": "Mártir cristã venerada como símbolo da música e da fé.",
        "padroeiro": "Da música e dos músicos",
        "ano": "Século II–III",
        "local": "Roma, Itália",
        "link": "https://pt.wikipedia.org/wiki/Cec%C3%ADlia",
        "categoria": "santos",
        "dia_santo": "22 de Novembro"
    },
    {
        "nome": "São Miguel Arcanjo",
        "descricao": "Arcanjo guerreiro que lidera as forças celestiais contra o mal.",
        "padroeiro": "Dos policiais, militares e da proteção espiritual",
        "ano": "Eterno (figura bíblica)",
        "local": "Céu",
        "link": "https://pt.wikipedia.org/wiki/Miguel_(arcanjo)",
        "categoria": "santos",
        "dia_santo": "29 de Setembro (Festa dos Arcanjos)"
    },
    {
        "nome": "São Gabriel Arcanjo",
        "descricao": "Mensageiro de Deus que anunciou a Maria a vinda de Jesus.",
        "padroeiro": "Das comunicações e mensageiros",
        "ano": "Eterno (figura bíblica)",
        "local": "Céu",
        "link": "https://pt.wikipedia.org/wiki/Gabriel_(arcanjo)",
        "categoria": "santos",
        "dia_santo": "29 de Setembro (Festa dos Arcanjos)"
    },
    {
        "nome": "São Rafael Arcanjo",
        "descricao": "Arcanjo curador que acompanha e protege os viajantes.",
        "padroeiro": "Da cura e dos viajantes",
        "ano": "Eterno (figura bíblica)",
        "local": "Céu",
        "link": "https://pt.wikipedia.org/wiki/Rafael_(arcanjo)",
        "categoria": "santos",
        "dia_santo": "29 de Setembro (Festa dos Arcanjos)"
    },
    {
        "nome": "Santa Bernadette Soubirous",
        "descricao": "Vidente de Lourdes, conhecida por sua humildade e fé.",
        "padroeiro": "Dos pobres e dos enfermos",
        "ano": "1844–1879",
        "local": "Lourdes, França",
        "link": "https://pt.wikipedia.org/wiki/Bernadette_Soubirous",
        "categoria": "santos",
        "dia_santo": "16 de Abril"
    },
    {
        "nome": "São Domingos de Gusmão",
        "descricao": "Fundador da ordem dos dominicanos, defensor da verdade e da pregação.",
        "padroeiro": "Dos astrônomos e pregadores",
        "ano": "1170–1221",
        "local": "Caleruega, Espanha",
        "link": "https://pt.wikipedia.org/wiki/Domingos_de_Gusm%C3%A3o",
        "categoria": "santos",
        "dia_santo": "8 de Agosto"
    },
    {
        "nome": "Santa Catarina de Sena",
        "descricao": "Mística e doutora da Igreja, influenciou papas e trouxe paz a seu tempo.",
        "padroeiro": "Da Europa e das enfermeiras",
        "ano": "1347–1380",
        "local": "Siena, Itália",
        "link": "https://pt.wikipedia.org/wiki/Catarina_de_Sena",
        "categoria": "santos",
        "dia_santo": "29 de Abril"
    },
    {
        "nome": "São Padre Pio",
        "descricao": "Sacerdote estigmatizado conhecido por milagres, confissões e profundo amor a Deus.",
        "padroeiro": "Dos confessores e das dores",
        "ano": "1887–1968",
        "local": "Pietrelcina, Itália",
        "link": "https://pt.wikipedia.org/wiki/Padre_Pio",
        "categoria": "santos",
        "dia_santo": "23 de Setembro"
    },
    {
        "nome": "Santa Clara de Assis",
        "descricao": "Fundadora das Clarissas e exemplo de pobreza, humildade e dedicação a Cristo.",
        "padroeiro": "Da televisão e das comunicações",
        "ano": "1194–1253",
        "local": "Assis, Itália",
        "link": "https://pt.wikipedia.org/wiki/Clara_de_Assis",
        "categoria": "santos",
        "dia_santo": "11 de Agosto"
    },
    {
        "nome": "São José",
        "descricao": "Pai adotivo de Jesus e exemplo de humildade, trabalho e obediência.",
        "padroeiro": "Da família, dos pais, dos trabalhadores e da Igreja",
        "ano": "Século I",
        "local": "Belém / Nazaré",
        "link": "https://pt.wikipedia.org/wiki/S%C3%A3o_Jos%C3%A9",
        "categoria": "santos",
        "dia_santo": "19 de Março"
    },
    {
        "nome": "São Carlo Acutis",
        "descricao": "Jovem italiano que utilizou a tecnologia para evangelizar e catalogar milagres eucarísticos. Conhecido por sua vida simples, alegria e profunda devoção à Eucaristia.",
        "padroeiro": "Da internet, dos jovens e dos programadores",
        "ano": "1991–2006",
        "local": "Londres (nascimento) / Milão, Itália",
        "link": "https://pt.wikipedia.org/wiki/Carlo_Acutis",
        "categoria": "santos",
        "dia_santo": "12 de Outubro"
    },
    {
        "nome": "Santa Teresinha do Menino Jesus",
        "descricao": "Religiosa carmelita conhecida pela 'pequena via', um caminho espiritual de amor, simplicidade e humildade. Doutora da Igreja.",
        "padroeiro": "Das missões, dos missionários e das vocações",
        "ano": "1873–1897",
        "local": "Alençon, França",
        "link": "https://pt.wikipedia.org/wiki/Teresa_de_Lisieux",
        "categoria": "santos",
        "dia_santo": "1º de Outubro"
    },
    {
        "nome": "Santa Teresa d'Ávila",
        "descricao": "Religiosa carmelita, mística e reformadora do Carmelo. Conhecida por suas obras espirituais e pela profunda vida de oração. Considerada Doutora da Igreja.",
        "padroeiro": "Dos escritores, dos professores e da vida interior",
        "ano": "1515–1582",
        "local": "Ávila, Espanha",
        "link": "https://pt.wikipedia.org/wiki/Teresa_de_%C3%81vila",
        "categoria": "santos",
        "dia_santo": "15 de Outubro"
    },
    {
        "nome": "Fiéis Leigos",
        "descricao": "Os leigos são todos os batizados que participam da vida da Igreja por meio da oração, dos sacramentos e da missão no mundo. São chamados a testemunhar o Evangelho no cotidiano.",
        "link": "",
        "categoria": "cargos"
    },
    {
        "nome": "Ministros Extraordinários e Líderes Pastorais",
        "descricao": "Catequistas, ministros da Palavra e ministros da Eucaristia que auxiliam nas celebrações, catequeses e serviços comunitários. Não são sacerdotes, mas colaboram diretamente com a paróquia.",
        "link": "",
        "categoria": "cargos"
    },
    {
        "nome": "Diácono",
        "descricao": "Serve à Igreja através da caridade, pregação e celebrações como batismos e casamentos. Pode ser permanente ou estar em preparação para se tornar padre.",
        "link": "",
        "categoria": "cargos"
    },
    {
        "nome": "Padre",
        "descricao": "Responsável por conduzir comunidades, celebrar missas, confessar, administrar sacramentos e orientar espiritualmente os fiéis. É o pastor direto da paróquia.",
        "link": "",
        "categoria": "cargos"
    },
    {
        "nome": "Vigário",
        "descricao": "Padre que auxilia o pároco na administração da paróquia e o substitui quando necessário. Colabora nas celebrações e no cuidado pastoral.",
        "link": "",
        "categoria": "cargos"
    },
    {
        "nome": "Pároco",
        "descricao": "Sacerdote encarregado de uma paróquia. Coordena atividades, administra o templo, organiza pastorais e acompanha a vida espiritual da comunidade.",
        "link": "",
        "categoria": "cargos"
    },
    {
        "nome": "Bispo",
        "descricao": "Responsável por uma diocese, que reúne várias paróquias. Possui a plenitude do sacramento da Ordem e cuida da unidade, doutrina e missão na região. Pode ordenar diáconos e padres.",
        "link": "",
        "categoria": "cargos"
    },
    {
        "nome": "Arcebispo",
        "descricao": "Um bispo que governa uma arquidiocese, geralmente mais importante historicamente ou pastoralmente. Supervisiona dioceses vizinhas em uma província eclesiástica.",
        "nivel": 8,
        "link": "",
        "categoria": "cargos"
    },
    {
        "nome": "Cardeal",
        "descricao": "Conselheiro direto do Papa. Pode comandar dioceses importantes, trabalhar no Vaticano e, principalmente, eleger o novo Papa em caso de morte ou renúncia.",
        "link": "",
        "categoria": "cargos"
    },
    {
        "nome": "Papa",
        "descricao": "Sucessor de São Pedro e líder máximo da Igreja Católica. Guia espiritual de mais de um bilhão de fiéis, responsável por ensinar, governar e promover a unidade da Igreja.",
        "link": "",
        "categoria": "cargos"
    },
    {
        "nome": "Nossa Senhora de Fátima",
        "local": "Fátima, Portugal",
        "ano": 1917,
        "descricao": "Nossa Senhora apareceu a três pastorinhos — Lúcia, Francisco e Jacinta — revelando mensagens de conversão, oração e penitência. Milhares testemunharam o Milagre do Sol, um fenômeno em que o sol pareceu girar e descer ao horizonte.",
        "link": "",
        "categoria": "Títulos Marianos"
    },
    {
        "nome": "Nossa Senhora de Lourdes",
        "local": "Lourdes, França",
        "ano": 1858,
        "descricao": "A Virgem Maria apareceu a Bernadette Soubirous, pedindo oração pela conversão dos pecadores. Uma fonte milagrosa surgiu na gruta, e até hoje milhões de fiéis relatam curas físicas e espirituais após visitarem Lourdes.",
        "link": "",
        "categoria": "Títulos Marianos"
    },
    {
        "nome": "Nossa Senhora de Guadalupe",
        "local": "Cidade do México, México",
        "ano": 1531,
        "descricao": "Nossa Senhora apareceu a Juan Diego e deixou sua imagem impressa milagrosamente em seu manto, o tilma. O tecido, que deveria ter se degradado há séculos, permanece intacto e é considerado um dos maiores milagres marianos.",
        "link": "",
        "categoria": "Títulos Marianos"
    },
    {
        "nome": "Nossa Senhora Aparecida",
        "local": "Aparecida, Brasil",
        "ano": 1717,
        "descricao": "A imagem de Nossa Senhora foi encontrada por pescadores no Rio Paraíba após várias tentativas frustradas de pesca. Depois disso, os peixes apareceram em abundância. Muitos milagres foram atribuídos à santa, hoje padroeira do Brasil.",
        "link": "",
        "categoria": "Títulos Marianos"
    },
    {
        "nome": "Nossa Senhora das Graças",
        "local": "Paris, França",
        "ano": 1830,
        "descricao": "Maria apareceu à jovem Catarina Labouré e pediu a criação da Medalha Milagrosa. Desde então, inúmeros fiéis relatam graças, curas e livramentos atribuídos ao uso da medalha com fé.",
        "link": "",
        "categoria": "Títulos Marianos"
    },
    {
        "nome": "Nossa Senhora de La Salette",
        "local": "La Salette, França",
        "ano": 1846,
        "descricao": "Apareceu a dois jovens pastores, Maximin e Mélanie, chorando e pedindo conversão, reconciliação e respeito a Deus. La Salette tornou-se santuário de peregrinação e símbolo de misericórdia.",
        "link": "",
        "categoria": "Títulos Marianos"
    },
    {
        "nome": "Nossa Senhora de Knock",
        "local": "Knock, Irlanda",
        "ano": 1879,
        "descricao": "Uma aparição silenciosa envolvendo Nossa Senhora, São José e São João Evangelista foi testemunhada por 15 pessoas. A visão permaneceu por horas e é lembrada como sinal de esperança e proteção para o povo irlandês.",
        "link": "",
        "categoria": "Títulos Marianos"
    },
    {
        "nome": "Milagre Eucarístico de Lanciano",
        "ano": 750,
        "local": "Lanciano, Itália",
        "descricao": "Durante uma missa, um monge que duvidava da presença real viu a hóstia transformar-se em carne e o vinho em sangue diante de todos. As relíquias permanecem preservadas até hoje e foram analisadas pela ciência.",
        "link": "https://pt.wikipedia.org/wiki/Milagre_eucar%C3%ADstico_de_Lanciano",
        "categoria": "milagres"
    },
    {
        "nome": "Milagre de Bolsena-Orvieto",
        "ano": 1263,
        "local": "Bolsena e Orvieto, Itália",
        "descricao": "Um padre que duvidava da Eucaristia viu a hóstia sangrar sobre o corporal durante a missa. Esse milagre inspirou o Papa Urbano IV a instituir a festa de Corpus Christi.",
        "link": "https://www.arautos.org/destaque/os-milagres-catolicos/milagre-eucaristico-de-orvieto",
        "categoria": "milagres"
    },
    {
        "nome": "Milagre Eucarístico de Buenos Aires",
        "ano": 1996,
        "local": "Buenos Aires, Argentina",
        "descricao": "Uma hóstia encontrada no chão foi colocada em água e, poucos dias depois, transformou-se em tecido cardíaco humano com sinais de sofrimento intenso. Estudos científicos confirmaram compatibilidade com sangue AB.",
        "link": "https://pt.wikipedia.org/wiki/Milagre_Eucar%C3%ADstico_de_Buenos_Aires",
        "categoria": "milagres"
    },
    {
        "nome": "Milagre Eucarístico de Sokolka",
        "ano": 2008,
        "local": "Sokolka, Polônia",
        "descricao": "Uma hóstia caída foi recolhida e, após alguns dias, parte dela transformou-se em tecido cardíaco humano vivo. Estudos confirmaram a integração perfeita entre o pão e o tecido.",
        "link": "https://pt.aleteia.org/2019/04/13/milagre-eucaristico-de-sokolka-hostia-e-tecido-do-coracao-de-uma-pessoa-em-agonia/",
        "categoria": "milagres"
    },
    {
        "nome": "Milagre de Tixtla",
        "ano": 2006,
        "local": "Tixtla, México",
        "descricao": "Durante uma missa, a hóstia consagrada começou a sangrar visivelmente. Investigações confirmaram que o sangue era humano e apresentava sinais de inflamação ativa, como se o tecido estivesse vivo.",
        "link": "https://www.terapiaparaalmas.com.br/post/comprova%C3%A7%C3%B5es-cient%C3%ADficas-do-milagre-eucar%C3%ADstico-de-tixtla",
        "categoria": "milagres"
    },
    {
        "nome": "Milagre Eucarístico de Santarém",
        "ano": 1247,
        "local": "Santarém, Portugal",
        "descricao": "Uma mulher que duvidava da fidelidade do marido comprou uma hóstia consagrada para fazer feitiçaria. A hóstia começou a sangrar em sua casa e foi levada à igreja, onde continua preservada.",
        "link": "https://pt.wikipedia.org/wiki/Milagre_eucar%C3%ADstico_de_Santar%C3%A9m",
        "categoria": "milagres"
    },
    {
        "nome": "Milagre de Siena",
        "ano": 1730,
        "local": "Siena, Itália",
        "descricao": "Hóstias roubadas foram encontradas intactas meses depois. Séculos se passaram e as hóstias permanecem perfeitamente conservadas sem explicação científica, como se tivessem sido feitas ontem.",
        "link": "https://www.sendarium.com/2021/09/o-milagre-eucaristico-de-siena.html",
        "categoria": "milagres"
    },
    {
        "nome": "Pai Nosso",
        "descricao": "Pai nosso, que estais no céu, santificado seja o Vosso nome; venha a nós o Vosso reino; seja feita a Vossa vontade, assim na terra como no céu. O pão nosso de cada dia nos dai hoje; perdoai-nos as nossas ofensas, assim como nós perdoamos a quem nos tem ofendido; e não nos deixeis cair em tentação, mas livrai-nos do mal. Amém.",
        "link": "https://www.youtube.com/watch?v=YN0rSSqc8xs",
        "categoria": "orações"
    },
    {
        "nome": "Ave Maria",
        "descricao": "Ave Maria, cheia de graça, o Senhor é convosco; bendita sois vós entre as mulheres e bendito é o fruto do vosso ventre, Jesus. Santa Maria, Mãe de Deus, rogai por nós, pecadores, agora e na hora da nossa morte. Amém.",
        "link": "https://www.youtube.com/watch?v=LBQiW5YuHAk",
        "categoria": "orações"
    },
    {
        "nome": "Santo Anjo do Senhor",
        "descricao": "Santo Anjo do Senhor, meu zeloso guardador, se a ti me confiou a piedade divina, sempre me rege, me guarda, me governa e me ilumina. Amém.",
        "link": "https://www.youtube.com/watch?v=x8Ti3oK21TQ",
        "categoria": "orações"
    },
    {
        "nome": "Creio (Credo)",
        "descricao": "Creio em Deus Pai todo-poderoso, Criador do céu e da terra. E em Jesus Cristo, seu único Filho, nosso Senhor, que foi concebido pelo poder do Espírito Santo, nasceu da Virgem Maria, padeceu sob Pôncio Pilatos, foi crucificado, morto e sepultado; desceu à mansão dos mortos; ressuscitou ao terceiro dia; subiu aos céus e está sentado à direita de Deus Pai todo-poderoso, donde há de vir a julgar os vivos e os mortos. Creio no Espírito Santo, na Santa Igreja Católica, na comunhão dos santos, na remissão dos pecados, na ressurreição da carne e na vida eterna. Amém.",
        "link": "https://www.youtube.com/watch?v=cKN7s9MJRZg",
        "categoria": "orações"
    },
    {
        "nome": "Salve Rainha",
        "descricao": "Salve, Rainha, Mãe de misericórdia, vida, doçura e esperança nossa, salve! A vós bradamos os degredados filhos de Eva; a vós suspiramos, gemendo e chorando neste vale de lágrimas. Eia, pois, advogada nossa, esses vossos olhos misericordiosos a nós volvei; e depois deste desterro mostrai-nos Jesus, bendito fruto do vosso ventre. Ó clemente, ó piedosa, ó doce Virgem Maria!",
        "link": "https://www.youtube.com/watch?v=7qoNtIfapeU",
        "categoria": "orações"
    },
    {
        "nome": "A Cruz Sagrada",
        "descricao": "A cruz sagrada seja a minha luz; não seja o dragão meu guia. Retira-te, Satanás, nunca me aconselhes coisas vãs. É mal o que tu me offers, bebe tu mesmo do teu veneno.",
        "link": "https://www.youtube.com/watch?v=KHeOt9xgPTs",
        "categoria": "orações"
    }
];



function destacarTexto(texto, termo) {
    if (!termo) return texto;
    const regex = new RegExp(`(${termo.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&')})`, 'gi');
    return texto.replace(regex, '<mark>$1</mark>');
}

// --- 3. FUNÇÕES DE FILTRO E BUSCA (Corrigidas/Ajustadas) ---

function configurarFiltrosDeCategoria() {
    const linksCategoria = document.querySelectorAll('header nav a[data-categoria]');
    
    linksCategoria.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault(); 
            
            const categoria = this.getAttribute('data-categoria');
            
            if (cardIntroducao) {
                cardIntroducao.style.display = 'none';
            }
            
            const resultadosFiltrados = dados.filter(dado => {
                return dado.categoria === categoria;
            });
            
            renderizarCardsPorCategoria(resultadosFiltrados);
            
            // Verifica se o container existe antes de tentar rolar
            if (container) {
                container.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
}

function realizarBusca() {
    // Verifica se o campoBusca foi encontrado antes de tentar usar .value
    if (!campoBusca) return; 

    const termo = campoBusca.value.toLowerCase().trim();

    if (cardIntroducao) {
        cardIntroducao.style.display = termo.length > 0 ? 'none' : ''; 
    }
    
    if (!termo) {
        renderizarCardsPorCategoria(dados);
        return; 
    }

    const resultados = dados.filter(dado => {
        const nomeOuTitulo = (dado.nome || dado.titulo || "").toLowerCase();
        const descricao = (dado.descricao || "").toLowerCase();
        
        const ano = (dado.ano || "").toString().toLowerCase(); 
        const local = (dado.local || "").toLowerCase(); 
        const padroeiro = (dado.padroeiro || "").toLowerCase(); 
        const diaSanto = (dado.dia_santo || "").toLowerCase(); // Novo campo de busca
        
        return nomeOuTitulo.includes(termo) || 
                descricao.includes(termo) ||
                ano.includes(termo) ||
                local.includes(termo) ||
                padroeiro.includes(termo) ||
                diaSanto.includes(termo); 
    });

    renderizarCardsPorCategoria(resultados, termo);
}

function renderizarCardsPorCategoria(lista, termo = "") {
    // Verifica se o container foi encontrado antes de tentar manipulá-lo
    if (!container) return; 
    
    container.innerHTML = "";

    if (lista.length === 0) {
        container.innerHTML = "<p>Nenhum resultado encontrado.</p>";
        return;
    }

    const categorias = {};

    lista.forEach(dado => {
        const cat = dado.categoria || "Outros";
        if (!categorias[cat]) {
            categorias[cat] = [];
        }
        categorias[cat].push(dado);
    });

    for (const categoria in categorias) {
        const tituloCat = document.createElement("h2");
        tituloCat.textContent = categoria.charAt(0).toUpperCase() + categoria.slice(1);
        tituloCat.classList.add("categoria-titulo");
        
        container.appendChild(tituloCat);

        categorias[categoria].forEach(dado => {
            const article = document.createElement("article");
            article.classList.add("card");

            const tituloOriginal = dado.nome || dado.titulo || "Sem título";
            const descricaoOriginal = dado.descricao || "";

            const titulo = destacarTexto(tituloOriginal, termo);
            const descricao = destacarTexto(descricaoOriginal, termo);

            const infoAno = dado.ano 
                ? `<p><strong>Ano:</strong> ${destacarTexto(String(dado.ano), termo)}</p>` 
                : "";
            
            const infoLocal = dado.local 
                ? `<p><strong>Local:</strong> ${destacarTexto(dado.local, termo)}</p>` 
                : "";
            
            const infoPadroeiro = dado.padroeiro 
                ? `<p><strong>Padroeiro:</strong> ${destacarTexto(dado.padroeiro, termo)}</p>` 
                : "";
            
            // NOVO: Exibição do Dia do Santo
            const infoDiaSanto = dado.dia_santo 
                ? `<p><strong>Dia do Santo:</strong> ${destacarTexto(dado.dia_santo, termo)}</p>` 
                : "";

            const imagem = dado.img ? `<img src="${tituloOriginal}" alt="${tituloOriginal}" class="card-img">` : "";

            article.innerHTML = `
                ${imagem}
                <h3>${titulo}</h3>
                ${infoDiaSanto} 
                <p>${descricao}</p>
                ${infoAno}
                ${infoLocal}
                ${infoPadroeiro}
                ${dado.link ? `<p><a href="${dado.link}" target="_blank" rel="noopener noreferrer">Saiba mais</a></p>` : ""}
            `;

            container.appendChild(article);
        });
    }
}

// --- 4. INICIALIZAÇÃO E LISTENERS (Ajustados) ---

function iniciarBusca() {
    renderizarCardsPorCategoria(dados);
    configurarFiltrosDeCategoria(); 
}

// Configuração dos Listeners de Busca (Verifica se os elementos existem)
if (botaoBusca) {
    botaoBusca.addEventListener("click", realizarBusca);
}

if (campoBusca) {
    campoBusca.addEventListener("input", realizarBusca);
}

// Inicializa a aplicação
// Só executa se o contêiner principal de cards for encontrado
if (container) {
    iniciarBusca();
}