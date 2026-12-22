/* Create the Future: shared data for the student site and the teacher area.
   Lessons: Failed Success 1-5, Idea to Business 6-13, The Launch 14-17.
   Lessons 1-5 have "mo": the moments of the lesson, in order:
   start (sketchbook) · teach (the teacher presents) · own (alone, by role) · group · show (only some lessons) · close.
   Each moment: min (minutes, also the TV timer), cl (summary for the plan), steps (student), done, early, you (teacher), adult (other adult). */
(function(){
const CASES=[{"id":"VARIG","name":"Varig","what":"Brazilian airline","br":true,"color":"#FFC90A","icon":"plane","story":["Varig was a Brazilian airline. It was founded in 1927, in Porto Alegre.","In 1945, it created a foundation managed by its own workers. This was very different from other companies.","For many years, Varig was the famous name in flights from Brazil to other countries. Passengers remember the elegant service."],"wrong":"Varig had debts since the 1980s and did not change its old way of working. In 2003, it could not pay for its planes. In 2005, it asked the courts for help. In 2006, the company was divided and sold. In 2010, the old Varig was declared bankrupt.","ev":[["1927","The airline is founded in Porto Alegre"],["1945","It creates a foundation managed by workers"],["2003","It cannot pay for its planes"],["2005","It asks the courts for help"],["2006","The company is divided and sold"],["2010","The old company is declared bankrupt"]],"words":[["airline","a company with planes"],["flight","a trip by plane"],["worker","a person who works there"],["court","the place of judges and laws"]],"src":[["Gazeta do Povo","https://www.gazetadopovo.com.br/economia/varig-historia-disputa-judicial/"],["Band","https://www.band.com.br/economia/noticias/varig-a-trajetoria-da-estrela-do-sul-da-fundacao-ao-colapso-em-2006-202606261518"]],"model":false,"logo":"assets/logos/varig.svg"},{"id":"PLAYCENTER","name":"Playcenter","what":"Amusement park in São Paulo","br":true,"color":"#FF7BB0","icon":"ghost","story":["Playcenter was an amusement park in São Paulo. In 1971, its founder brought arcade games to Brazil. In 1973, he opened the park.","In 1988, the park created \"Noites do Terror\", with monsters walking in the park at night. It was a big success for many years.","In 1996, a new roller coaster arrived: Looping Star. More than 60 million people visited Playcenter."],"wrong":"One article says that old rides were expensive to repair. Shopping malls, video games and new parks also took visitors away. The park did not invest enough in new things. In 2012, Playcenter closed after 39 years. In 2016, the name came back as a small indoor park in a mall.","ev":[["1971","The founder brings arcade games to Brazil"],["1973","The park opens"],["1988","The first \"Noites do Terror\""],["1996","A new roller coaster arrives"],["2012","The park closes"],["2016","The name returns as a small indoor park"]],"words":[["amusement park","a park with rides and games"],["ride","a machine you sit on for fun"],["roller coaster","a fast train that goes up and down"],["mall","a big building with many shops"]],"src":[["Exame","https://exame.com/negocios/playcenter-como-e-onde-sera-o-primeiro-parque-sob-o-controle-da-cacau-show/"],["Click Petróleo e Gás","https://clickpetroleoegas.com.br/o-que-aconteceu-com-o-playcenter-do-parque-dos-sonhos-a-demolicao-por-que-o-playcenter-fechou-as-portas-mesmo-sendo-um-fenomeno-afch/"],["SBT News","https://sbtnews.sbt.com.br/noticia/brasil/cacau-show-compra-playcenter-relembre-as-principais-atracoes-do-parque"],["Coasterpedia","https://coasterpedia.net/wiki/Playcenter_São_Paulo"]],"model":false,"logo":"assets/logos/playcenter.png"},{"id":"KODAK","name":"Kodak","what":"Cameras and film","br":false,"color":"#FFC90A","icon":"camera","story":["Kodak is an American company. In 1900, it launched the Brownie, a simple camera that cost 1 dollar. Now everybody could take photos!","In 1935, it launched a famous color film. In 1963, it launched the Instamatic, a very easy camera. Families loved to print photos and make albums.","In 1975, a Kodak engineer built the first digital camera. It was as big as a toaster."],"wrong":"Kodak made its money with film. Digital cameras do not need film, so the company was slow to change. Other companies were faster. In January 2012, Kodak asked for protection because it could not pay its debts. In 2013, it came back as a smaller company.","ev":[["1900","It launches a camera for 1 dollar"],["1935","It launches a famous color film"],["1963","It launches the easy Instamatic"],["1975","An engineer builds a digital camera"],["2012","It cannot pay its debts"],["2013","It comes back, but smaller"]],"words":[["film","old material inside a camera"],["print","to put a photo on paper"],["toaster","a machine that makes toast"],["slow","not fast"]],"src":[["Kodak","https://www.kodak.com/en/company/page/photography-history/"],["SlashGear","https://www.slashgear.com/1386360/whatever-happened-to-kodak-explained/"]],"model":false,"logo":"assets/logos/kodak.svg"},{"id":"GURGEL","name":"Gurgel","what":"Brazilian car maker","br":true,"color":"#17915A","icon":"car","story":["Gurgel was a Brazilian car company. An engineer, João Gurgel, founded it in 1969. His dream was a car made 100% in Brazil.","In 1974, he showed the Itaipu, a small electric car for two people. That was very early!","In 1988, the company launched the BR-800, a small and simple car for the city. Gurgel made more than 40,000 cars."],"wrong":"In 1990, a tax rule changed. The Fiat Uno Mille had a similar price, but it was bigger and stronger. People stopped buying the BR-800. The government help did not come. In 1993, the company asked the courts for help because of its debts. In 1996, the factory closed.","ev":[["1969","An engineer starts the company"],["1974","It shows a small electric car"],["1988","It launches the BR-800"],["1990","A strong rival has a similar price"],["1993","It asks the courts for help"],["1996","The factory closes"]],"words":[["engineer","a person who designs machines"],["tax","money you pay to the government"],["stronger","with more power"],["factory","a place where people make things"]],"src":[["Pesquisa FAPESP","https://revistapesquisa.fapesp.br/en/the-history-of-a-brand/"],["iCarros","https://www.icarros.com.br/noticias/geral/o-nome-por-tras-da-marca:-joao-do-amaral-gurgel-/29039.html"]],"model":false,"logo":"assets/logos/gurgel.svg"},{"id":"GRADIENTE","name":"Gradiente","what":"Brazilian sound and games","br":true,"color":"#4E86FF","icon":"game","story":["Gradiente is a Brazilian electronics company. It was founded in 1964, in São Paulo. It was famous for sound systems.","In 1989, it launched the Phantom System, a video game console. In 1993, it started Playtronic, the company that represented Nintendo in Brazil.","In 2000, it asked to register the name \"iphone\" in Brazil. That was seven years before Apple's iPhone!"],"wrong":"In the 1990s, foreign companies entered the Brazilian market. Gradiente also had management problems and debts. In 2012, it sold a phone called \"iphone\", but it was not a success. In 2018, it asked the courts for help. The process ended in 2023, and today it invests in solar energy.","ev":[["1964","The company is founded in São Paulo"],["1989","It launches the Phantom System"],["1993","It starts to represent Nintendo in Brazil"],["2000","It asks to register the name \"iphone\""],["2012","It launches its own \"iphone\""],["2018","It asks the courts for help"]],"words":[["sound system","machines that play music"],["launch","to start to sell something new"],["foreign","from another country"],["management","the people who lead a company"]],"src":[["Exame","https://exame.com/tecnologia/gradiente-o-que-aconteceu-com-a-dona-do-iphone-brasileiro-e-que-dominou-o-varejo-dos-anos-1980"],["TecMundo (vídeo)","https://www.tecmundo.com.br/mercado/124706-historia-gradiente-marca-historica-brasil-video.htm"],["InfoMoney","https://www.infomoney.com.br/?p=2864241"]],"model":false,"logo":"assets/logos/gradiente.svg"},{"id":"TV MANCHETE","name":"TV Manchete","what":"Brazilian TV channel","br":true,"color":"#F4212B","icon":"tv","story":["Manchete was a Brazilian TV channel. It started in 1983. In 1984, a young presenter called Xuxa had a children's show there.","In 1990, the telenovela Pantanal was a giant success. It had more viewers than the telenovela on Globo.","Kids also loved the Japanese heroes on Manchete, like Saint Seiya (Cavaleiros do Zodíaco)."],"wrong":"The channel had money problems for many years. In 1995, the founder, Adolpho Bloch, died. In 1998, the money was very low: 540 people lost their jobs and many workers were not paid. In 1999, Manchete was sold and went off the air. RedeTV! took its place.","ev":[["1983","The channel starts"],["1984","Xuxa has a children's show"],["1990","Pantanal is a giant success"],["1995","The founder dies"],["1998","540 people lose their jobs"],["1999","The channel goes off the air"]],"words":[["channel","you watch programs on it"],["viewer","a person who watches TV"],["founder","the person who started a company"],["off the air","not on TV anymore"]],"src":[["Wikipedia","https://en.wikipedia.org/wiki/Rede_Manchete"],["DCI","https://www.dci.com.br/dci-mais/cinema-e-tv/por-que-a-tv-manchete-faliu-emissora-exibiu-pantanal/237698"]],"model":false,"logo":"assets/logos/manchete.svg"},{"id":"NOKIA","name":"Nokia","what":"Mobile phones","br":false,"color":"#1E49E2","icon":"phone","story":["Nokia is a company from Finland. It started in 1865, but not with phones: it made paper!","In 2000, it launched the Nokia 3310. People loved it because it was simple and strong. Many people played games on it.","In 2007, Apple launched the iPhone. In 2008, Nokia was still very big: it had about 40% of the smartphone market."],"wrong":"People wanted touch screens and apps. Nokia was slow to change its system, and it lost users fast. In 2014, it sold its phone business to Microsoft. Nokia did not go bankrupt: it still works with networks. In 2016, another company started to make phones with the Nokia name.","ev":[["1865","The company starts. It makes paper!"],["2000","It launches a simple, strong phone: the 3310"],["2007","Apple launches the iPhone"],["2008","It still has about 40% of the market"],["2014","It sells its phone business to Microsoft"],["2016","Another company uses the name on new phones"]],"words":[["paper","you write on it"],["screen","the front of a phone"],["network","a connection between phones"],["market","all the people who buy and sell"]],"src":[["The Irish Times","https://www.irishtimes.com/business/technology/nokia-timeline-1.1514981"],["BetaNews","https://betanews.com/article/flashback-friday-how-nokia-went-from-paper-merchant-supplier-to-mobile-phone-giant"],["Wikipedia","https://en.wikipedia.org/wiki/Nokia"]],"model":false,"logo":"assets/logos/nokia.svg"},{"id":"BLACKBERRY","name":"BlackBerry","what":"Phones with a keyboard","br":false,"color":"#B06BFF","icon":"phone","story":["BlackBerry started in Canada. In 1984, Mike Lazaridis and Douglas Fregin founded a company called Research In Motion.","In 1999, it launched the first BlackBerry: a small machine to send and receive email. In 2002, the first BlackBerry phone arrived. It had a small keyboard with real buttons.","In 2005, BlackBerry Messenger (BBM) arrived. People loved to chat on it. In 2011, about 85 million people used a BlackBerry."],"wrong":"In 2007, Apple launched the iPhone, with a big touch screen and apps. People wanted touch screens, but BlackBerry kept its keyboard for a long time. In 2013, it launched a new system, BlackBerry 10, but it was late. In 2016, it stopped making its own phones. On January 4, 2022, the old BlackBerry phones stopped working.","ev":[["1984","The company starts in Canada"],["1999","The first BlackBerry: email in your pocket"],["2005","BlackBerry Messenger (BBM) starts"],["2007","Apple launches the iPhone"],["2011","About 85 million people use it"],["2016","It stops making its own phones"]],"words":[["keyboard","the buttons with letters"],["email","a message on the internet"],["touch screen","a screen you use with your finger"],["late","after the right time"]],"src":[["Wikipedia","https://en.wikipedia.org/wiki/BlackBerry"],["CTV News","https://www.ctvnews.ca/sci-tech/article/many-blackberry-phones-to-stop-working/"]],"model":false,"logo":"assets/logos/blackberry.svg"},{"id":"MAPPIN","name":"Mappin","what":"Department store in São Paulo","br":true,"color":"#FF6A13","icon":"shop","story":["Mappin was a department store: many shops in one building. It opened in São Paulo in 1913. At first, it was for rich people.","In 1939, it moved to a big building in Praça Ramos, near the Theatro Municipal. It had beautiful shop windows, a famous clock and very popular sales.","In 1982, the owner died and his wife became the new boss. In 1991, Mappin bought five stores from another company, Sears."],"wrong":"The company grew, but the debt grew too. In the 1990s, there was more competition and the management had problems. In 1999, Mappin went bankrupt and closed its stores. In 2019, the name came back, but only as an online shop.","ev":[["1913","The first store opens in São Paulo"],["1939","It moves to Praça Ramos"],["1982","The owner dies"],["1991","It buys five Sears stores"],["1999","The company goes bankrupt"],["2019","The name returns as an online shop"]],"words":[["department store","a big store with many sections"],["shop window","the glass front of a store"],["sale","days with lower prices"],["owner","the person who has the company"]],"src":[["Tecnoblog","https://tecnoblog.net/noticias/mappin-vai-voltar-como-comercio-eletronico/"],["São Paulo Secreto","https://saopaulosecreto.com/voce-se-lembra-do-antigo-mappin/"],["Economic News Brasil","https://economicnewsbrasil.com.br/2025/01/25/mappin-do-luxo-a-falencia-o-imperio-que-ruiu-em-sao-paulo/"]],"model":false,"logo":"assets/logos/mappin.svg"},{"id":"ORKUT","name":"Orkut","what":"Social network","br":true,"color":"#FF9AC9","icon":"chat","story":["Orkut was a social network from Google. It started in January 2004. An engineer called Orkut Büyükkökten created it.","Brazilians loved it! At the end of 2004, 51% of the users were from Brazil. In 2008, the main office moved to Belo Horizonte.","People loved the \"communities\". The biggest one was for people who hate to wake up early."],"wrong":"In 2011, Facebook became bigger than Orkut in Brazil. Friends moved to other networks, and other friends followed. Google tried some changes, but it was late. In June 2014, Google said: \"Orkut will close.\" In September 2014, it closed.","ev":[["Jan 2004","The social network starts"],["End of 2004","51% of the users are from Brazil"],["2008","The office moves to Belo Horizonte"],["2011","Facebook becomes bigger in Brazil"],["Jun 2014","Google says: \"It will close\""],["Sep 2014","The network closes"]],"words":[["social network","a site to talk to friends"],["user","a person who uses a site"],["office","a place where people work"],["follow","to go after someone"]],"src":[["TecMundo","https://www.tecmundo.com.br/redes-sociais/408063-que-fim-levou-o-orkut-a-primeira-grande-rede-social-da-historia.htm"],["SBT News","https://sbtnews.sbt.com.br/noticia/tecnologia/orkut-faz-20-anos"]],"model":false,"logo":"assets/logos/orkut.svg"},{"id":"MSN","name":"MSN Messenger","what":"Chat on the computer","br":false,"color":"#17915A","icon":"chat","story":["MSN Messenger was a chat program from Microsoft. It started on July 22, 1999. You talked to your friends on the computer, in real time.","In 2003, new emoticons, pictures and backgrounds arrived. People wrote a short message next to their name: a song, a joke or a feeling.","In 2005, the name started to change to Windows Live Messenger, but everybody still said “MSN”. In 2009, more than 330 million people used it every month."],"wrong":"Smartphones arrived, and people started to chat on the phone, not on the computer. Social networks had chat too. In 2011, Microsoft bought Skype for 8.5 billion dollars. In November 2012, Microsoft said: “Messenger will close. Use Skype.” In April 2013, Messenger closed.","ev":[["1999","Microsoft launches MSN Messenger"],["2003","New emoticons and pictures arrive"],["2005","A new name: Windows Live Messenger"],["2009","More than 330 million users every month"],["2011","Microsoft buys Skype"],["2013","Messenger closes"]],"words":[["chat","to talk by writing messages"],["contact","a friend on your list"],["emoticon","a small face that shows a feeling"],["replace","to put a new thing in the place of an old one"]],"src":[["Wikipedia","https://en.wikipedia.org/wiki/MSN_Messenger"],["Microsoft (1999)","https://news.microsoft.com/1999/07/21/microsoft-launches-msn-messenger-service/"],["The Next Web","http://thenextweb.com/news/microsoft-emails-messenger-users-to-let-them-know-the-service-is-retiring-on-march-15-and-to-upgrade-to-skype"]],"model":false,"logo":"assets/logos/msn.png"},{"id":"TOYS R US","name":"Toys R Us","what":"Giant toy stores","color":"#FF6A13","icon":"toy","story":["Toys R Us was a chain of giant toy stores. In 1948, Charles Lazarus opened a small shop for baby furniture in Washington, USA.","He saw that parents wanted toys more than furniture. In 1957, he opened the first Toys R Us. It was like a supermarket, but only for toys.","A visit to the store was a special day for many families. In 1994, Lazarus left his job as the boss."],"wrong":"The company had about 5 billion dollars in debt, so it had no money for new ideas. Other stores and the internet sold toys too. In 2017, it asked the courts for help. In 2018, it closed its stores in the USA. In 2021, a new owner said the name would return, inside another store.","ev":[["1948","A small shop for baby furniture opens"],["1957","The first toy supermarket opens"],["1994","The founder leaves his job as the boss"],["2017","It asks the courts for help"],["2018","It closes its stores in the USA"],["2021","A new owner says the name will return"]],"words":[["toy","a thing children play with"],["furniture","tables, chairs and beds"],["debt","money you need to pay back"],["owner","the person who has the company"]],"src":[["History.com","https://www.history.com/news/toys-r-us-closing-legacy"],["Wikipedia","https://en.wikipedia.org/wiki/Toys_%22R%22_Us"]],"logo":"assets/logos/toysrus.svg"},{"id":"BLOCKBUSTER","name":"Blockbuster","what":"Video rental stores","br":false,"color":"#1E49E2","icon":"film","story":["Blockbuster was a chain of stores. People went there to rent films. The first store opened in 1985, in Dallas, USA.","Families loved Friday nights at the store. They walked, talked and chose a film together.","In 1997, a new company started: Netflix. In 2000, Netflix offered to sell itself to Blockbuster. Blockbuster said no. In 2004, Blockbuster had about 9,000 stores in the world. It was the top."],"wrong":"Netflix sent films to people's homes, with no late fees. Blockbuster had about 1 billion dollars in debt. In 2010, it went bankrupt. By 2014, the last company stores were closed. One independent store is still open in Bend, USA.","ev":[["1985","The first store opens in Dallas"],["1997","A new company called Netflix starts"],["2000","The company says no to Netflix"],["2004","It has about 9,000 stores"],["2010","The company goes bankrupt"],["2014","The last company stores are closed"]],"words":[["rent","to pay to use something for some days"],["store","a place where you buy things"],["late fee","money you pay when you are late"],["debt","money you need to pay back"]],"src":[["History.com","https://www.history.com/this-day-in-history/October-19/first-blockbuster-store-opens"],["Business Insider","https://www.businessinsider.in/slideshows/miscellaneous/the-rise-and-fall-of-blockbuster/slidelist/73310925.cms"]],"model":true,"logo":"assets/logos/blockbuster.svg"}];
const BRIEFS={"VARIG":["Varig was a very famous airline in Brazil. It took Brazilians to other countries.",[["Who started Varig, and where?","Varig fundação história"],["What was different about flying with Varig?","Varig serviço de bordo"],["How do people remember Varig? Find one old TV ad.","Varig comercial antigo"],["When did Varig start to fly to other countries?","Varig primeiros voos internacionais"],["When did the money problems get serious?","Varig crise dívidas"],["What happened to Varig in the end?","Varig venda falência"]]],"PLAYCENTER":["Playcenter was a big amusement park in São Paulo. Many adults in Brazil went there on school trips.",[["Who opened Playcenter, and when?","Playcenter história fundador"],["Which ride was the most famous? When did it arrive?","Playcenter montanha-russa Looping Star"],["What was “Noites do Terror”, and why did people love it?","Playcenter Noites do Terror"],["How many people visited the park? Find one number.","Playcenter visitantes milhões"],["Which new places and hobbies took the visitors away?","Playcenter por que fechou concorrência"],["When did it close, and what came after?","Playcenter fechamento retorno"]]],"KODAK":["Kodak made cameras and film. For many years, a family photo was a Kodak photo.",[["Who started Kodak, and what was the first cheap camera?","George Eastman Kodak Brownie camera"],["How did people take and print photos with film?","how film cameras work Kodak"],["Why did families love Kodak? Find one old ad.","Kodak moment old ad"],["When did Kodak sell more than all the others? Find one number.","Kodak market share film peak"],["Who made the first digital camera? What did Kodak do with it?","Steven Sasson first digital camera"],["What happened to Kodak in the end? Does it exist today?","Kodak bankruptcy today"]]],"GURGEL":["Gurgel was a car company with a big dream: a car made 100% in Brazil.",[["Who was João Gurgel, and when did he start?","João Gurgel história fundação"],["What was special about the Itaipu?","Gurgel Itaipu carro elétrico"],["Who bought Gurgel cars, and why?","Gurgel fãs clube BR-800"],["How many cars did Gurgel make? Find one number.","Gurgel quantos carros produziu"],["Which other car became a big problem for Gurgel?","Gurgel BR-800 concorrente popular imposto"],["When did the factory close, and why?","Gurgel falência fábrica"]]],"GRADIENTE":["Gradiente was a Brazilian company of sound systems and video games.",[["Where and when did Gradiente start?","Gradiente empresa história fundação"],["Which video game did it make in Brazil?","Gradiente Phantom System"],["Why do people collect Gradiente products today?","Gradiente colecionadores som antigo"],["What did Gradiente do with Nintendo?","Gradiente Playtronic Nintendo"],["Gradiente and Apple wanted the same name. Which name, and why?","Gradiente iphone nome Apple"],["What happened to Gradiente in the end?","Gradiente recuperação judicial"]]],"TV MANCHETE":["Manchete was a Brazilian TV channel. Your parents probably watched it when they were young.",[["Who started TV Manchete, and when?","TV Manchete Adolpho Bloch inauguração"],["Which famous person had a children’s show there?","TV Manchete programa infantil"],["Which Japanese heroes did kids love on Manchete?","TV Manchete tokusatsu anime"],["Which telenovela was a giant success?","TV Manchete novela maior audiência"],["When did the workers stop receiving money?","TV Manchete crise salários greve"],["When did it go off the air? What took its place?","TV Manchete fim sucessora"]]],"NOKIA":["Nokia is a company from Finland. For many years, it was the king of mobile phones.",[["What did Nokia make before phones?","Nokia history before phones"],["Why was the Nokia 3310 so famous?","Nokia 3310 launch"],["What did people do with their Nokia? Ask one adult too.","Nokia Snake game ringtone"],["When did Nokia sell more phones than all the others? Find one number.","Nokia market share peak"],["Which new phone changed everything? What was different?","Nokia iPhone touch screen"],["Who bought the phone business? What does Nokia do today?","Nokia sold phone business today"]]],"BLACKBERRY":["BlackBerry made phones with a small keyboard. Before the iPhone, it was the phone of business people and of many teenagers.",[["Who started the company, and where?","BlackBerry RIM história fundação Canadá"],["What was special about a BlackBerry phone?","BlackBerry teclado email"],["Why did people love BBM? Ask an adult too.","BBM BlackBerry Messenger"],["How many people used BlackBerry at the top? Find one number.","BlackBerry usuários pico"],["Which new phone changed everything? What was different?","BlackBerry iPhone tela touch"],["When did BlackBerry stop making phones? What does it do today?","BlackBerry para de fabricar celulares"]]],"MAPPIN":["Mappin was a famous department store in the center of São Paulo: many shops in one building.",[["When did Mappin open, and who were its first customers?","Mappin história loja São Paulo"],["What was new in this store? Look at the shop windows.","Mappin vitrines novidades"],["What do people remember? Find the song of the old ads.","Mappin jingle liquidação"],["When did it move to the big building near the Theatro Municipal?","Mappin Praça Ramos prédio"],["When did the debts start to grow?","Mappin dívidas anos 1990"],["When did it close? Did the name come back?","Mappin falência volta online"]]],"ORKUT":["Orkut was a social network from Google. In Brazil, almost everybody had a profile.",[["Who created Orkut? Why does it have this name?","Orkut Büyükkökten história"],["What were “communities” and “scraps”?","Orkut comunidades scraps como funcionava"],["Which communities were the funniest? Find one.","Orkut comunidades engraçadas"],["How many users were from Brazil? Find one number.","Orkut porcentagem usuários brasileiros"],["Which other network became bigger? When?","Facebook ultrapassa Orkut Brasil"],["When did Orkut close? What did Google say?","fim do Orkut Google anúncio"]]],"MSN":["MSN Messenger was a chat program on the computer. Your parents probably used it after school or after work.",[["Who made MSN Messenger, and when did it start?","MSN Messenger lançamento Microsoft 1999"],["How did it work? What could you do on it?","MSN Messenger como funcionava"],["What did people love? Look for the “nudge” and the emoticons.","MSN chamar atenção emoticons"],["How many people used it at the top? Find one number.","MSN Messenger usuários 2009"],["Which apps took its place? Why?","fim do MSN Skype celular"],["When did it close? What did Microsoft say?","MSN Messenger fim 2013"]]],"TOYS R US":["Toys R Us was a chain of giant toy stores. For many kids, it was the best place in the world.",[["Who started it, and what did the first shop sell?","Charles Lazarus Toys R Us first store"],["What was new in this store? Think of a supermarket.","Toys R Us toy supermarket history"],["Why did kids love it? Find one old ad.","Toys R Us kid commercial"],["How many stores did it have? Find one number.","Toys R Us number of stores"],["Where did people start to buy toys?","Toys R Us Walmart Amazon competition"],["When did the stores close? Did it come back?","Toys R Us bankruptcy return"]]],"BLOCKBUSTER":["Blockbuster was a chain of video stores. Families went there to rent films for the weekend.",[["When and where did the first store open?","first Blockbuster store"],["How did people rent a film? What was a “late fee”?","how Blockbuster worked late fees"],["Why was Friday night special at Blockbuster?","Blockbuster Friday night memories"],["How many stores did it have at the top? Find one number.","Blockbuster number of stores peak"],["Which small company did Blockbuster refuse to buy?","Blockbuster refused to buy Netflix"],["When did it go bankrupt? How many stores are open today?","last Blockbuster store"]]]};
const LESSONS=[
 {
  "n": 1,
  "name": "Adapt or Fall",
  "q": "Why do strong things fall?",
  "out": "A team, a tower and your first sketchbook page",
  "words": [
   "tall",
   "base",
   "stand",
   "fall (fell)"
  ],
  "date": "2027-02-15",
  "open": true,
  "refs": [
   [
    "Our project",
    "The exhibition, the year and everything you will make.",
    "index.html#project"
   ]
  ],
  "mo": [
   {
    "k": "start",
    "min": 10,
    "cl": "Find the group, write the header and draw the tallest thing they know",
    "steps": [
     "Find your group. Sit down.",
     "Open your sketchbook on two clean pages.",
     "Write the header: Name, Class, Date, Lesson topic.",
     "Draw the tallest thing you know."
    ],
    "done": "Your header is complete.",
    "you": "At the door: tells each student the group and the role.",
    "adult": "Gives the sketchbooks and helps with the header."
   },
   {
    "k": "teach",
    "min": 15,
    "cl": "See the exhibition, learn the six roles and the silence signal, hear the challenge",
    "steps": [
     "Look: this is where we are going.",
     "Learn the six roles. Find your role.",
     "Hand up means silence. We practice twice.",
     "Listen to the challenge: the tallest paper tower."
    ],
    "done": "You know your role and the silence signal.",
    "you": "Shows the exhibition. Calls each role to stand up and says its job. Practices the signal twice. Shows the challenge.",
    "adult": "Shows each job at one table, as a student."
   },
   {
    "k": "own",
    "min": 7,
    "cl": "Plan their own tower in the sketchbook, without touching the paper",
    "steps": [
     "Do not touch the paper yet.",
     "Draw YOUR tower in your sketchbook.",
     "Write 2 labels: top and base.",
     "Read your job for the build."
    ],
    "done": "You have one tower drawing.",
    "you": "Keeps the time. Gives no tips.",
    "adult": "Puts 6 sheets and 1 m of tape on the side table for each group."
   },
   {
    "k": "group",
    "min": 43,
    "cl": "Show the plans, choose one, build in 25 min and measure",
    "steps": [
     "Show your drawing. 30 seconds each.",
     "Choose one idea, or mix two.",
     "Build it. Each role does its job.",
     "Hands off! We count to 10. Leo measures."
    ],
    "done": "It stands for 10 seconds without hands.",
    "early": "Make it taller.",
    "you": "Walks around and gives no tips. Says when 5 min are left. Measures every tower and types the height on the TV.",
    "adult": "Checks the rules: 6 sheets and 1 m of tape. Takes photos."
   },
   {
    "k": "close",
    "min": 15,
    "cl": "Draw the group's tower, write the height and one sentence with because, check the list",
    "steps": [
     "Draw your group's tower in your sketchbook.",
     "Write the height.",
     "Write: Our tower stood / fell because ___.",
     "Check the list. Leave the table clean."
    ],
    "done": "Your two pages are complete.",
    "you": "Models one sentence with “because” on the board. Closes with the hook.",
    "adult": "Stamps the sketchbooks."
   }
  ],
  "check": [
   "I know my group and my role.",
   "We built one tower with 6 sheets and 1 m of tape.",
   "We measured it. It stood for 10 seconds, or we know why it fell.",
   "My two pages are complete, with one sentence with “because”."
  ]
 },
 {
  "n": 2,
  "name": "Open the Case",
  "q": "How does a famous company disappear?",
  "out": "Six facts with a year, in order",
  "words": [
   "founded",
   "launch",
   "bankrupt",
   "close"
  ],
  "date": "2027-02-22",
  "open": true,
  "co": true,
  "refs": [
   [
    "The rise and fall of Blockbuster",
    "Video on YouTube. We watch the first 2 minutes together.",
    "https://www.youtube.com/watch?v=rTVkUHrprk8"
   ]
  ],
  "mo": [
   {
    "k": "start",
    "min": 8,
    "cl": "Write the header and one brand that the family remembers",
    "steps": [
     "Open your sketchbook. Write the header.",
     "Left page, at the top: write one brand that your family talks about.",
     "It does not exist anymore."
    ],
    "done": "One brand is in your sketchbook.",
    "you": "Listens to 3 answers.",
    "adult": "Takes attendance."
   },
   {
    "k": "teach",
    "min": 17,
    "cl": "See the 9,000 lights go out, watch 2 min of the video, vote, get the company and watch one role done by the teacher",
    "steps": [
     "Watch: 9,000 stores, then one.",
     "Watch 2 minutes of the video.",
     "Vote: you are the boss.",
     "Look at the TV: the company of your group.",
     "Watch Leo do role 4, step by step."
    ],
    "done": "You know your company and your role.",
    "you": "Shows the lights, the video and the vote. Draws the companies. Models role 4 with Blockbuster: question, search, answer, second website, 3 more questions.",
    "adult": "Checks that each student opened lesson 2, the company and the role."
   },
   {
    "k": "own",
    "min": 30,
    "cl": "Research their own question alone, write the fact, check the year and answer 3 more questions",
    "steps": [
     "Open lesson 2. Tap your company. Tap your role.",
     "Read your question. Search on Google, alone.",
     "Write in your sketchbook: In ____, the company ____.",
     "Check the year in a second website.",
     "Answer your 3 more questions."
    ],
    "done": "One fact, one year, two websites and 3 more answers.",
    "early": "Help a person in your group. Do not answer for them.",
    "you": "Walks around: “Show me the website.”",
    "adult": "Stays with students who are stuck. Checks the years with the answer key."
   },
   {
    "k": "group",
    "min": 17,
    "cl": "Read the facts from role 1 to 6, put the years in order and mark the bad moment",
    "steps": [
     "Read your fact aloud: role 1, then role 2…",
     "Put the years in order, from old to new.",
     "Everybody copies the timeline on the right page.",
     "Choose the bad moment. Mark it in red."
    ],
    "done": "Your group can tell the story in 30 seconds.",
    "early": "Tell it again without reading.",
    "you": "Listens to half of the groups.",
    "adult": "Listens to the other half and stamps."
   },
   {
    "k": "show",
    "min": 10,
    "cl": "Each Speaker tells the story of the company in 30 seconds",
    "steps": [
     "Speakers (role 4), stand up.",
     "Tell the story of your company in 30 seconds.",
     "Start: In ____, ____ started. End: In ____, it ____.",
     "Everybody listens. Then one question for each group."
    ],
    "done": "Every group told its story.",
    "you": "Calls each group and keeps the 30 seconds.",
    "adult": "Writes each company and its bad moment on the board."
   },
   {
    "k": "close",
    "min": 8,
    "cl": "Check the list and leave the table ready",
    "steps": [
     "Check the list.",
     "Something missing? Do it now.",
     "Role 2 returns the material. The table is ready."
    ],
    "done": "Every item has a check.",
    "you": "Closes with the hook.",
    "adult": "Checks the tables."
   }
  ],
  "check": [
   "I answered my question: one fact, one year, two websites.",
   "I answered my 3 more questions.",
   "We put our facts in order. The bad moment is in red.",
   "Our Speaker told the story to the class."
  ]
 },
 {
  "n": 3,
  "name": "The Domino Effect",
  "q": "Who pushed the first domino?",
  "out": "A chain of causes that really falls",
  "words": [
   "because",
   "so",
   "debt",
   "competitor"
  ],
  "date": "2027-03-01",
  "open": true,
  "co": true,
  "file": true,
  "refs": [
   [
    "What is the “domino effect”?",
    "Easy text in English, from VOA Learning English.",
    "https://learningenglish.voanews.com/a/domino-artwork-video-goes-viral-whats-trending-today/3504354.html"
   ]
  ],
  "mo": [
   {
    "k": "start",
    "min": 8,
    "cl": "Copy the bad moment of the timeline and write one guess",
    "steps": [
     "Open your sketchbook. Write the header.",
     "Copy the bad moment of your timeline.",
     "Why did it happen? Write one guess."
    ],
    "done": "One guess is in your sketchbook.",
    "you": "Listens to 3 guesses.",
    "adult": "Takes attendance."
   },
   {
    "k": "teach",
    "min": 12,
    "cl": "Watch the Blockbuster dominoes fall and learn the six domino questions",
    "steps": [
     "Watch: one push, and everything falls.",
     "Look at the six dominoes. Each one is a role.",
     "A fact has proof in the text. An opinion has no proof."
    ],
    "done": "You know the question of your domino.",
    "you": "Pushes the Blockbuster dominoes on the TV and reads each one with “so”. Shows one fact and one opinion.",
    "adult": "Gives half a sheet of thick paper to each student."
   },
   {
    "k": "own",
    "min": 28,
    "cl": "Answer their domino question with proof from the case file, write it with so and make the domino",
    "steps": [
     "Open lesson 3. Read the case file of your company.",
     "Read the question of your domino.",
     "Find the answer. Copy the proof: 3 to 6 words.",
     "Write your domino in your sketchbook, with “so”.",
     "Make your domino: fold the foot, write the sentence, draw."
    ],
    "done": "Your domino has a sentence, a proof and a drawing.",
    "early": "Help the next domino of your group.",
    "you": "Asks: “Where is the proof?”",
    "adult": "Stays with the 2 weaker groups."
   },
   {
    "k": "group",
    "min": 27,
    "cl": "Put the dominoes 1 to 6 in order, read the chain, fix it and make it fall",
    "steps": [
     "Put the dominoes in order: 1 to 6.",
     "Read the chain aloud. Does every “so” make sense?",
     "Something is wrong? Fix one domino.",
     "Copy the chain on your right page.",
     "Stand them up. Push the first one."
    ],
    "done": "All six fall in order.",
    "early": "Which domino could the company stop? Why?",
    "you": "Listens to each chain and stamps.",
    "adult": "Helps to stand the dominoes up."
   },
   {
    "k": "close",
    "min": 15,
    "cl": "Giant line with the dominoes of all the groups, check the list",
    "steps": [
     "Giant line: all the groups make one long line.",
     "Leo pushes the first domino.",
     "Check the list. Leave the table ready."
    ],
    "done": "The giant line fell.",
    "you": "Leads the giant line. Closes with the hook.",
    "adult": "Films the giant line. Keeps one domino per group."
   }
  ],
  "check": [
   "I found the answer to my domino question and the proof.",
   "My domino has a sentence with “so” and a drawing.",
   "Our six dominoes fall in order.",
   "The chain is on my right page."
  ]
 },
 {
  "n": 4,
  "name": "Front Page",
  "q": "Can you tell this story in 10 seconds?",
  "out": "Panel 01, The Failure We Studied",
  "words": [
   "headline",
   "love",
   "lose (lost)",
   "crisis"
  ],
  "date": "2027-03-08",
  "open": true,
  "co": true,
  "refs": [
   [
    "Today’s front pages",
    "Real newspapers from many countries. What do you see first?",
    "https://frontpages.freedomforum.org/gallery"
   ]
  ],
  "mo": [
   {
    "k": "start",
    "min": 8,
    "cl": "Choose the better headline and write one headline for the company",
    "steps": [
     "Open your sketchbook. Write the header.",
     "Which headline is better? A: “The company had some problems.” B: “9,000 stores. Then one.”",
     "Write: I choose ___ because ___.",
     "Write one headline for your company: 6 words or less."
    ],
    "done": "Your headline is in your sketchbook.",
    "you": "Asks 3 students: “Why?”",
    "adult": "Takes attendance."
   },
   {
    "k": "teach",
    "min": 12,
    "cl": "See a front page for 5 seconds and the model of Panel 01, one part for each role",
    "steps": [
     "Look at the front page for 5 seconds.",
     "What do you remember? The big words.",
     "Look at Panel 01: one headline and six parts.",
     "Your role is your part."
    ],
    "done": "You know your part of the panel.",
    "you": "Shows the front page for 5 seconds. Shows Panel 01 and the six parts.",
    "adult": "Cuts 1 white A4 into 6 cards for each group and gives 1 black A4 card."
   },
   {
    "k": "own",
    "min": 30,
    "cl": "Make their own part of Panel 01: pencil in the sketchbook, check, then marker on the card",
    "steps": [
     "Open lesson 4. Read your part.",
     "Use your notes from lesson 2.",
     "Pencil first, in your sketchbook.",
     "Show it to the Checker (role 5). The Checker shows Leo.",
     "Copy it on your card with a marker. Big letters!"
    ],
    "done": "Your part is ready. A person can read it from 2 meters.",
    "early": "Help the slowest part. No new decoration.",
    "you": "English table: checks the Checkers.",
    "adult": "Glue table."
   },
   {
    "k": "group",
    "min": 22,
    "cl": "Read the headlines, vote, write the winner and glue the panel",
    "steps": [
     "Read all the headlines aloud.",
     "Vote. Not for your own!",
     "The Writer (role 3) writes the winner big, at the top.",
     "Glue the 6 parts in order on the black card.",
     "Go 2 meters back. Can you read it?"
    ],
    "done": "Panel 01 is complete.",
    "you": "Checks each panel from 2 meters.",
    "adult": "Helps with the glue."
   },
   {
    "k": "show",
    "min": 8,
    "cl": "The 10-second test: each Speaker shows the panel and the class says what they remember",
    "steps": [
     "Speakers (role 4), hold up your panel.",
     "The class looks for 10 seconds.",
     "The class says what they remember.",
     "Nobody remembers the headline? Make it bigger."
    ],
    "done": "Every panel passed the 10-second test.",
    "you": "Counts 10 seconds for each panel.",
    "adult": "Takes a photo of each panel."
   },
   {
    "k": "close",
    "min": 10,
    "cl": "Copy the 3 interview questions for home, check the list",
    "steps": [
     "Your mission at home: interview a person older than 30.",
     "Copy the 3 questions on your right page.",
     "Phone or WhatsApp is OK. Portuguese is OK.",
     "Check the list. Leave the table ready."
    ],
    "done": "The 3 questions are in your sketchbook.",
    "you": "Explains the interview with one example.",
    "adult": "Keeps the panels in the class folder."
   }
  ],
  "check": [
   "I wrote one headline with 6 words or less.",
   "I made my part of Panel 01.",
   "Our panel passed the 10-second test.",
   "The 3 interview questions are in my sketchbook."
  ]
 },
 {
  "n": 5,
  "name": "Memory Lab",
  "q": "What is worth keeping?",
  "out": "Two rules for your own business",
  "words": [
   "remember",
   "used to",
   "keep",
   "avoid"
  ],
  "date": "2027-03-15",
  "open": true,
  "co": true,
  "file": true,
  "refs": [],
  "mo": [
   {
    "k": "start",
    "min": 8,
    "cl": "Read the interview and underline the best memory",
    "steps": [
     "Open your sketchbook. Write the header.",
     "Read your interview.",
     "Underline the best memory.",
     "No interview? Write a place you loved that closed."
    ],
    "done": "One memory is underlined.",
    "you": "Counts how many interviews arrived.",
    "adult": "Takes attendance."
   },
   {
    "k": "teach",
    "min": 18,
    "cl": "Listen to a live guest, write 3 words and play Keep or avoid",
    "steps": [
     "Listen to our guest. Write 3 words, not sentences.",
     "You can ask one question.",
     "Play: keep or avoid?",
     "People do not miss a store. They miss a feeling."
    ],
    "done": "Three words in your sketchbook.",
    "you": "Interviews the guest with the 3 questions (10 min). Plays Keep or avoid with Blockbuster.",
    "adult": "Stays with the guest, or is the guest."
   },
   {
    "k": "own",
    "min": 25,
    "cl": "Find one KEEP idea (roles 1-3) or one AVOID idea (roles 4-6) and write one memory in English",
    "steps": [
     "Open lesson 5. Read your role question.",
     "Roles 1, 2 and 3 look for KEEP. Roles 4, 5 and 6 look for AVOID.",
     "Use the case file, your interview and your dominoes.",
     "Write one memory: People loved ___.",
     "Write your idea: We will keep ___. / We will avoid ___."
    ],
    "done": "One memory and one rule idea are in your sketchbook.",
    "early": "Write a second idea.",
    "you": "Asks: “Is it a product or a feeling?”",
    "adult": "Stays with the 2 weaker groups."
   },
   {
    "k": "group",
    "min": 22,
    "cl": "KEEP team and AVOID team each choose one rule, everybody writes both",
    "steps": [
     "KEEP team (1, 2, 3): read your ideas. Choose one.",
     "AVOID team (4, 5, 6): read your ideas. Choose one.",
     "Make each rule short: 6 words or less.",
     "Everybody writes both rules big on the right page.",
     "The Leader (role 1) asks for the stamp."
    ],
    "done": "KEEP and AVOID have the stamp.",
    "early": "Which app today breaks your AVOID rule?",
    "you": "Stamps half of the groups.",
    "adult": "Stamps the other half."
   },
   {
    "k": "close",
    "min": 17,
    "cl": "Count the stamps of lessons 1 to 5, finish what is missing, check the list",
    "steps": [
     "Count your stamps from lesson 1 to lesson 5.",
     "Which page is missing something? Finish it now.",
     "Check the list. Leave the table ready."
    ],
    "done": "Five lessons, five complete pages.",
    "you": "Checks the sketchbooks of 3 groups. Closes the research.",
    "adult": "Checks the other 3 groups."
   }
  ],
  "check": [
   "I listened to our guest and wrote three words.",
   "I wrote one memory in simple English.",
   "We have two rules, KEEP and AVOID, with the stamp.",
   "My pages from lesson 1 to lesson 5 are complete."
  ]
 },
 {
  "n": 6,
  "name": "Creative Hunt",
  "q": "What problem can creativity solve?",
  "out": "One creative field and one real problem",
  "words": [
   "creative",
   "sell",
   "problem",
   "choose"
  ],
  "date": "2027-03-29",
  "open": false
 },
 {
  "n": 7,
  "name": "Know the User",
  "q": "Who has this problem?",
  "out": "Panel 02, The Need We Found",
  "words": [
   "user",
   "need",
   "alone",
   "boring"
  ],
  "date": "2027-04-05",
  "open": false
 },
 {
  "n": 8,
  "name": "Wild Ideas",
  "q": "What will your business be?",
  "out": "Your business idea, approved",
  "words": [
   "idea",
   "build",
   "together",
   "choose"
  ],
  "date": "2027-04-12",
  "open": false
 },
 {
  "n": 9,
  "name": "Build V1",
  "q": "Can someone use it in one minute?",
  "out": "Prototype V1 in cardboard",
  "words": [
   "cut",
   "fold",
   "glue",
   "try"
  ],
  "date": "2027-04-19",
  "open": false
 },
 {
  "n": 10,
  "name": "Reality Check",
  "q": "What happens when another person uses it?",
  "out": "Test results and a plan for V2",
  "words": [
   "works",
   "gets stuck",
   "easier",
   "stronger"
  ],
  "date": "2027-04-26",
  "open": false
 },
 {
  "n": 11,
  "name": "New Look",
  "q": "What is the name of your business?",
  "out": "A name, a logo, a slogan and the first page of the website",
  "words": [
   "logo",
   "slogan",
   "shape",
   "simple"
  ],
  "date": "2027-05-03",
  "open": false
 },
 {
  "n": 12,
  "name": "Build V2",
  "q": "Is V2 ready for a stranger?",
  "out": "V2 built and tested by a new person",
  "words": [
   "better",
   "bigger",
   "clearer",
   "ready"
  ],
  "date": "2027-05-10",
  "open": false
 },
 {
  "n": 13,
  "name": "Price It and Pack",
  "q": "Would people pay for it?",
  "out": "Panels 03, 04 and 05, and a closed box",
  "words": [
   "cost",
   "price",
   "profit",
   "proud"
  ],
  "date": "2027-05-17",
  "open": false
 },
 {
  "n": 14,
  "name": "Set the Stage",
  "q": "How does a stand tell a story?",
  "out": "The stand is assembled",
  "words": [
   "stand",
   "left",
   "right",
   "center"
  ],
  "date": "2027-08-02",
  "open": false
 },
 {
  "n": 15,
  "name": "Say It",
  "q": "Can you say it in 40 seconds?",
  "out": "A 4-line pitch and a 30-second video",
  "words": [
   "welcome",
   "try it",
   "question",
   "loud"
  ],
  "date": "2027-08-09",
  "open": false
 },
 {
  "n": 16,
  "name": "Dress Rehearsal",
  "q": "What do real visitors do?",
  "out": "Feedback from real visitors",
  "words": [
   "visitor",
   "smile",
   "explain",
   "improve"
  ],
  "date": "2027-08-16",
  "open": false
 },
 {
  "n": 17,
  "name": "Final Fix",
  "q": "What if something goes wrong?",
  "out": "Everything ready for the show",
  "words": [
   "broken",
   "calm",
   "shift",
   "future"
  ],
  "date": "2027-08-23",
  "open": false
 }
];
window.CTF={CASES,BRIEFS,LESSONS,
 ROLE6:["The beginning","The product","The fans","The top","The change","The end"],
 /* lesson 2: 3 more questions per role, after the first answer */
 FOLLOW:[
 [
  "In what year did it start?",
  "What did it sell or do first?",
  "Draw the first product, store or logo."
 ],
 [
  "How did people use it? Write: First… Then… Last…",
  "What was new about it at that time?",
  "Draw it with 2 labels."
 ],
 [
  "Who used it? Kids, teenagers, families or adults?",
  "Find one thing people remember about it.",
  "Why did people love it? Write: People loved ___."
 ],
 [
  "In what year was it at the top?",
  "Find one more big number: stores, users, people or money.",
  "Who was its biggest rival at that time?"
 ],
 [
  "What new thing arrived in the world?",
  "Why was the new thing better for people?",
  "Did the company change fast or slow? What did it do?"
 ],
 [
  "In what year did it end, close or get sold?",
  "What happened to the stores, the workers or the users?",
  "Does the name exist today? Where?"
 ]
],
 /* lesson 1: the job of each role during the build */
 TOWER6:[
 "Read the rules aloud. Say when the 3 minutes to plan are over.",
 "Get 6 sheets and 1 m of tape. You are the only one who stands up.",
 "Write the plan of the group: who builds which part.",
 "Tell the class: why did our tower stand, or why did it fall?",
 "Check the rules: 6 sheets, 1 m of tape, nothing else. Count the 10 seconds.",
 "Take 3 photos: the plan, the build and the final tower."
],
 /* lesson 3: one domino per role [name, guiding question, Blockbuster example] */
 DOM6:[
 [
  "The push",
  "What new thing arrived?",
  "Netflix sent films to people’s homes,"
 ],
 [
  "The people",
  "What did the customers do then?",
  "so fewer people went to the store,"
 ],
 [
  "The money",
  "What happened to the money?",
  "so the company made less money,"
 ],
 [
  "The decision",
  "What did the company do, or not do?",
  "so it did not change fast enough,"
 ],
 [
  "The bad moment",
  "What was the worst moment?",
  "so its debt got too big,"
 ],
 [
  "The end",
  "How did it end? Write the year.",
  "so it went bankrupt in 2010."
 ]
],
 CAUSES:["A new technology","A new rival","Too much debt","A bad decision","People changed","The country changed"],
 /* lesson 4: the part of Panel 01 for each role [title, task, sentence, drawing] */
 PART6:[
 [
  "The start",
  "Who started it, when and where?",
  "In ____, ____ started ____.",
  "Draw the first store or product."
 ],
 [
  "What it sold",
  "What did it sell?",
  "It sold ____.",
  "Draw it big, with 2 labels."
 ],
 [
  "The good years",
  "Why did people love it?",
  "People loved ____.",
  "Draw people having fun with it."
 ],
 [
  "The top",
  "Find one big number from the best years.",
  "In ____, it had ____.",
  "Write the number very big."
 ],
 [
  "The change",
  "What new thing arrived?",
  "____ arrived, so ____.",
  "Draw the new thing."
 ],
 [
  "The fall",
  "How did it end?",
  "In ____, it ____.",
  "Draw the most important moment."
 ]
],
 INTERVIEW:["Do you remember this brand? Where did you use it?","What did you love about it?","What do you miss today?"],
 /* lesson 5: roles 1-3 look for KEEP, roles 4-6 for AVOID */
 KA6:[
 [
  "KEEP",
  "What did the first customers love?"
 ],
 [
  "KEEP",
  "What was special about the product?"
 ],
 [
  "KEEP",
  "What feeling did people have? Look at the interviews."
 ],
 [
  "AVOID",
  "At the top, what did the company forget?"
 ],
 [
  "AVOID",
  "Look at domino 1. What new thing did the company not see?"
 ],
 [
  "AVOID",
  "What mistake brought the end: debt, being late or no change?"
 ]
],
 MOMENTS:{start:'Start in your sketchbook',teach:'Watch and listen',own:'On your own',group:'With your group',show:'Show the class',close:'Before you leave'},
 CAL:["2027-02-15","2027-02-22","2027-03-01","2027-03-08","2027-03-15","2027-03-29","2027-04-05","2027-04-12","2027-04-19","2027-04-26","2027-05-03","2027-05-10","2027-05-17","2027-08-02","2027-08-09","2027-08-16","2027-08-23"],WILD:"2027-05-24",
 PH:[["Failed Success",1,5],["Idea to Business",6,13],["The Launch",14,17]],
 EXPO:["2027-08-28","2027-08-29"],
 JOBS:[["Leader","reads the steps aloud"],["Materials","gets and returns things"],["Writer","writes for the group"],["Speaker","talks for the group"],["Checker","checks the English and the list"],["Reporter","takes the photos"]],
 RUB:[["Sketchbook","One page only, or no sentence.","Two pages, but labels or part of the sentence are missing.","Two complete pages: title, drawing, labels and sentence."],["English","Points or answers in Portuguese.","Uses the words of the day with help from the model.","Says or writes a sentence of their own with the model of the day."],["Teamwork","Does not do their part, or disturbs the group.","Does their part when somebody reminds them.","Does their part alone and helps a classmate."],["Research","Answer with no year or no source.","Fact with a year or a source, but not both.","Fact, year and source, with the year checked in another website."]],
 SB:{"url":"https://imodobxbarcsjylvitxt.supabase.co","key":"sb_publishable_jkHrLZkNR4Zh3XtHEgpTMA_JnMMpG6w"}
};
window.CASES=CASES;
})();
