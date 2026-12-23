// ============================================================
//  FILE DA MODIFICARE: qui ci sono nome, dedica e frasi.
//  Per aggiungere o cambiare un giorno, modifica la riga col numero.
//  Dopo ogni modifica ricarica il file online (GitHub / Netlify).
//  Le caselle senza frase mostrano un messaggio "in preparazione".
// ============================================================

const NOME = "Cicci";                        // il suo nome
const DEDICA = "Spacchetta ogni giorno una casella e scopri la sororpresona del giorno";
const FIRMA = "Nani";              // appare in fondo a ogni messaggio

// Pagina di accesso: domanda di sicurezza e data giusta della risposta
const DOMANDA = "Quando ci siamo messi insieme?";
const PIN = "011026";   // data in 6 cifre: giorno, mese, anno (ggmmaa), 1 ottobre 2026
const SUGGERIMENTO = "Pensa al giorno in cui è iniziato tutto.";  // compare dopo 3 errori (lascia "" per toglierlo)

const FRASI = {
  1: "Non aspettarti niente di speciale, ma pur di farti vedere quanto ci tengo a te mi sono inventato questa idea, oggi e' il nostro mesiversario,e come primo regalo tira fuori la mglia dell' inter che andiamo a vedere la nostra PAZZA.",
  2: "Secondo giorno,oggi mercoledi' mi cadono le palle, ma almeno ieri ci siam divertiti(spero), siccome vengo dal passato non posso saperlo. Buona giornata amore, ti amo <3",
  3: "TERZO DAYYY.Tre cose che mi piacciono di te:adoro il tuo modo di vestire perche' sei versatile ed elegante quando serve,i tuoi occhi quando sorridi,e i tuoi scatti di affetto/pazzia.Ce ne sono tante altre ma oggi e'solo il terzo giorno quindi solo 3,non corriamo.Ti amo ,ci vediamo domani con la quarta casella bebi.(P.S. se percaso oggi ti ha scritto un coglione chiedendoti di andare in hotel da lui,girami il numero che gli mando un trans.)",
  4: "Lets goo quarto fucking day darlingggg.Ce li stiam godendo sti mesi ma spesso temo che l'infatuazione dei primi mesi ti passi e ti stanchi di noi, ma me li godo perche' come li sto vivendo con te,con nessun altra.Spero un po ti stia intrigando sto calendario perche' e' bello succoso.Ti amoo...",
  5: "Quinto giorno, vorrei un botto dormire con te, magari non sara' nel breve termine ma prima o poi accadra', e' una cosa che dobbiamo assolutamente fare, o perlomeno fingiamo di farlo il pomeriggio chiudendo la tapparella hahaa.(P.S. preparati che domani seratona,e sorpresina,una cazzatina non aspettarti chissa' che)Ti amoo",
  6: "Siamo vivi da ieri sera? beh speriam di si,devo stare nele condizioni di andare a lavoro domani.Oggi domenica,non so se ci siamo gia organizzati per dormire insieme,beh sarebbe assurdo,speriamo in un prima o poi.",
  7: "Finalmente oggi ci siam visti, spero che dopo la cazzatina che ti ho regalato non mi fotterai piu' i miei burro cacao hahahah.Ti amo",
  8: "Giorno ottooo,spero di esser sopravvissuto ieri a lavoro,mi aspettavo ci fosse l'inferno.Sicuro ti avro' pensata tutto il giorno(come sempre)sperando di finire presto e vederti.ti amoo",
  9: "L'ho sistemato amore,dovrebbe funzionare tutto mo,ieri son stato davvero bene,spero di aver fatto una buona impressione a tua mamma.(p.s. SONO ANCORA PIENISSIMO,ho mangiato assai assai,tutto buonissimo)",
  10: "Giorno dieci,non so se ieri son riuscito a passare visto che oggi avro' due verifiche e devo studiare,in ogni caso preparati che domani ci vediamoooo,Ti amooo",
  11: "Venerdii oggi avrai il 18 quindi non so se ci vediamoo ma sabato perforza,non so se avro' casa libera,ma nel caso se ti va di venire a cena da me recuperiamo quella cenetta in sospeso che avevamo,ti preparo qualcosa io finalmente direi.ti amoo",
  12: "Sabatooooo,stase ci vediamoo,oggi voglio solo ricordarti di quanto sei importante per me,sorridi sempre che sei contagiosa,ti amo❤️ ",
  13: "Ooo finalmente risistemato,ieri modestamente avrò cucinato da Dio,come al solito,ma dove lo ritrovi un altro così?anche te però sei unica,cè da dirlo,ti amo.",
  14: "Primo giorno dell' ultima settimana dell' ultimo trimestre della nostra vita,spacca tutto che ce la fai a recuperare amore❤️",
  15: "Manca sempre meno alla fine del calendario,ci stai pensando a quale possa essere il regalo?🤔",
  16: "Mercoledì,spero tu abbia studiato per italiano,se no lo prendi nel...,vabbe,spacca tutto come sempre,e ricordati che sei tutta la mia vita,ti amo.manca sempre menooo...",
  17: "Giovedì,speriamo sia andata bene la verifica d'italiano,in ogni caso sfogati con un po di sano shopping(se vuoi comprarmi una ps5 con gta6 non mi lamento),divertiti e preparati a vedermi pelato.Ti amo",
  18: "Venerdì,stasera ennesimo compleanno,sappiamo come arriviamo ma non sappiamo in che condizioni torniamo,cumple ire pt.2? hahahah scherzo,ci vediamo stase e vediamo che succede,voglio vederti con i tuoi nuovi acquisti e super outfit con il quale mi fai un sangue della madonna.Ti amo❤️",
  19: "Sabatooo,oggi speriam sia decente dai,in ogni caso se vuoi lasciarmi dopo questa lo capisco.Anche se,se tu facessi la pelata ti amerei ancora di più..almeno non abbiamo sempre sti capelli in mezzo,che dici?",
  20: "Polpette dell'IKEAAAAA,ci sfondiamo oggi,ieri sera son stato bene da voi,mi son proprio divertito tutti insieme a chiacchierare ridere e scherzare,non lo facevo da tanto,spero ricapiti.RINGRAZIA TANTISSIMO la Lilli per la cena e l'ospitalità,l' avrei salutata ma stava dormendo;inoltre oggi cerca di svegliarti presto che dobbiam fare altre tappe oltre all'IKEA,tra cui quella per il tuo regalo😉,e dobbiam pure mangiare,quindi se io ho il videoclip alle 14.30,cerchiamo di andar presto così passiam una bella giornata di shopping tranquilli.Ti amo tanto amore mio🐎❤️ ",
  21: "Lunedì,meno un giorno alle vacanze non vedo l'ora di vederci la mattina prima che tu parta e dormire assieme,magari domani organizziam qualcosa io e te o anche con gli altri in disco,ti amo bimba.",
  22: "-3 giorni a nataleeeee,non sei curiosa di vedere il tuo regalo?ieri ho fatto vedere a tutti quanto fosse bello e gli ho raccontato della giornata di shopping,ti sfoggio sempre io amore.",
  23: "-2 giornii ed è nataleee.Mi piace passare le sere con te a cazzeggiare e farci le coccole,sono diverse dal solito;ma d'altronde tutto con te mi piace,ti amo bebesita. ",
  24: "-1,domani è nataleee,finalmente il primo assieme anche se non fisicamente.Non vedo l'ora che tu apra il mio regalo,secondo me ti piacerà tanto tanto.(manca anche sempre meno al tuo viaggio a Miami mi mancherai tanto,ti amo❤️❤️❤️",
};
