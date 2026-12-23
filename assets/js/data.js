/* Create the Future: shared data for the student site and the teacher area.
   Lessons: Failed Success 1-5, Idea to Business 6-13, The Launch 14-17.
   Lessons 1-5 have "mo": the moments of the lesson, in order:
   start (sketchbook) · teach (the teacher presents) · own (alone, by role) · group · show (only some lessons) · close.
   Each lesson: desc (short description under the big question, lesson page hero), day (the Day Task, 10 min in the sketchbook) and ask (the question of Before you leave).
   Each moment: t (title, optional), min (minutes, also the TV timer), cl (summary for the plan), steps (student), done, early, you (teacher), adult (other adult). */
(function(){
const CASES=[{"id":"VARIG","name":"Varig","what":"Brazilian airline","br":true,"color":"#FFC90A","icon":"plane","story":["Varig was a Brazilian airline. It was founded in 1927, in Porto Alegre.","In 1945, it created a foundation managed by its own workers. This was very different from other companies.","For many years, Varig was the famous name in flights from Brazil to other countries. Passengers remember the elegant service."],"wrong":"Varig had debts since the 1980s and did not change its old way of working. In 2003, it could not pay for its planes. In 2005, it asked the courts for help. In 2006, the company was divided and sold. In 2010, the old Varig was declared bankrupt.","ev":[["1927","The airline is founded in Porto Alegre"],["1945","It creates a foundation managed by workers"],["2003","It cannot pay for its planes"],["2005","It asks the courts for help"],["2006","The company is divided and sold"],["2010","The old company is declared bankrupt"]],"words":[["airline","a company with planes"],["flight","a trip by plane"],["worker","a person who works there"],["court","the place of judges and laws"]],"src":[["Gazeta do Povo","https://www.gazetadopovo.com.br/economia/varig-historia-disputa-judicial/"],["Band","https://www.band.com.br/economia/noticias/varig-a-trajetoria-da-estrela-do-sul-da-fundacao-ao-colapso-em-2006-202606261518"]],"model":false,"logo":"assets/logos/varig.svg"},{"id":"PLAYCENTER","name":"Playcenter","what":"Amusement park in São Paulo","br":true,"color":"#FF7BB0","icon":"ghost","story":["Playcenter was an amusement park in São Paulo. In 1971, its founder brought arcade games to Brazil. In 1973, he opened the park.","In 1988, the park created \"Noites do Terror\", with monsters walking in the park at night. It was a big success for many years.","In 1996, a new roller coaster arrived: Looping Star. More than 60 million people visited Playcenter."],"wrong":"One article says that old rides were expensive to repair. Shopping malls, video games and new parks also took visitors away. The park did not invest enough in new things. In 2012, Playcenter closed after 39 years. In 2016, the name came back as a small indoor park in a mall.","ev":[["1971","The founder brings arcade games to Brazil"],["1973","The park opens"],["1988","The first \"Noites do Terror\""],["1996","A new roller coaster arrives"],["2012","The park closes"],["2016","The name returns as a small indoor park"]],"words":[["amusement park","a park with rides and games"],["ride","a machine you sit on for fun"],["roller coaster","a fast train that goes up and down"],["mall","a big building with many shops"]],"src":[["Exame","https://exame.com/negocios/playcenter-como-e-onde-sera-o-primeiro-parque-sob-o-controle-da-cacau-show/"],["Click Petróleo e Gás","https://clickpetroleoegas.com.br/o-que-aconteceu-com-o-playcenter-do-parque-dos-sonhos-a-demolicao-por-que-o-playcenter-fechou-as-portas-mesmo-sendo-um-fenomeno-afch/"],["SBT News","https://sbtnews.sbt.com.br/noticia/brasil/cacau-show-compra-playcenter-relembre-as-principais-atracoes-do-parque"],["Coasterpedia","https://coasterpedia.net/wiki/Playcenter_São_Paulo"]],"model":false,"logo":"assets/logos/playcenter.png"},{"id":"KODAK","name":"Kodak","what":"Cameras and film","br":false,"color":"#FFC90A","icon":"camera","story":["Kodak is an American company. In 1900, it launched the Brownie, a simple camera that cost 1 dollar. Now everybody could take photos!","In 1935, it launched a famous color film. In 1963, it launched the Instamatic, a very easy camera. Families loved to print photos and make albums.","In 1975, a Kodak engineer built the first digital camera. It was as big as a toaster."],"wrong":"Kodak made its money with film. Digital cameras do not need film, so the company was slow to change. Other companies were faster. In January 2012, Kodak asked for protection because it could not pay its debts. In 2013, it came back as a smaller company.","ev":[["1900","It launches a camera for 1 dollar"],["1935","It launches a famous color film"],["1963","It launches the easy Instamatic"],["1975","An engineer builds a digital camera"],["2012","It cannot pay its debts"],["2013","It comes back, but smaller"]],"words":[["film","old material inside a camera"],["print","to put a photo on paper"],["toaster","a machine that makes toast"],["slow","not fast"]],"src":[["Kodak","https://www.kodak.com/en/company/page/photography-history/"],["SlashGear","https://www.slashgear.com/1386360/whatever-happened-to-kodak-explained/"]],"model":false,"logo":"assets/logos/kodak.svg"},{"id":"GURGEL","name":"Gurgel","what":"Brazilian car maker","br":true,"color":"#17915A","icon":"car","story":["Gurgel was a Brazilian car company. An engineer, João Gurgel, founded it in 1969. His dream was a car made 100% in Brazil.","In 1974, he showed the Itaipu, a small electric car for two people. That was very early!","In 1988, the company launched the BR-800, a small and simple car for the city. Gurgel made more than 40,000 cars."],"wrong":"In 1990, a tax rule changed. The Fiat Uno Mille had a similar price, but it was bigger and stronger. People stopped buying the BR-800. The government help did not come. In 1993, the company asked the courts for help because of its debts. In 1996, the factory closed.","ev":[["1969","An engineer starts the company"],["1974","It shows a small electric car"],["1988","It launches the BR-800"],["1990","A strong rival has a similar price"],["1993","It asks the courts for help"],["1996","The factory closes"]],"words":[["engineer","a person who designs machines"],["tax","money you pay to the government"],["stronger","with more power"],["factory","a place where people make things"]],"src":[["Pesquisa FAPESP","https://revistapesquisa.fapesp.br/en/the-history-of-a-brand/"],["iCarros","https://www.icarros.com.br/noticias/geral/o-nome-por-tras-da-marca:-joao-do-amaral-gurgel-/29039.html"]],"model":false,"logo":"assets/logos/gurgel.svg"},{"id":"GRADIENTE","name":"Gradiente","what":"Brazilian sound and games","br":true,"color":"#4E86FF","icon":"game","story":["Gradiente is a Brazilian electronics company. It was founded in 1964, in São Paulo. It was famous for sound systems.","In 1989, it launched the Phantom System, a video game console. In 1993, it started Playtronic, the company that represented Nintendo in Brazil.","In 2000, it asked to register the name \"iphone\" in Brazil. That was seven years before Apple's iPhone!"],"wrong":"In the 1990s, foreign companies entered the Brazilian market. Gradiente also had management problems and debts. In 2012, it sold a phone called \"iphone\", but it was not a success. In 2018, it asked the courts for help. The process ended in 2023, and today it invests in solar energy.","ev":[["1964","The company is founded in São Paulo"],["1989","It launches the Phantom System"],["1993","It starts to represent Nintendo in Brazil"],["2000","It asks to register the name \"iphone\""],["2012","It launches its own \"iphone\""],["2018","It asks the courts for help"]],"words":[["sound system","machines that play music"],["launch","to start to sell something new"],["foreign","from another country"],["management","the people who lead a company"]],"src":[["Exame","https://exame.com/tecnologia/gradiente-o-que-aconteceu-com-a-dona-do-iphone-brasileiro-e-que-dominou-o-varejo-dos-anos-1980"],["TecMundo (vídeo)","https://www.tecmundo.com.br/mercado/124706-historia-gradiente-marca-historica-brasil-video.htm"],["InfoMoney","https://www.infomoney.com.br/?p=2864241"]],"model":false,"logo":"assets/logos/gradiente.svg"},{"id":"TV MANCHETE","name":"TV Manchete","what":"Brazilian TV channel","br":true,"color":"#F4212B","icon":"tv","story":["Manchete was a Brazilian TV channel. It started in 1983. In 1984, a young presenter called Xuxa had a children's show there.","In 1990, the telenovela Pantanal was a giant success. It had more viewers than the telenovela on Globo.","Kids also loved the Japanese heroes on Manchete, like Saint Seiya (Cavaleiros do Zodíaco)."],"wrong":"The channel had money problems for many years. In 1995, the founder, Adolpho Bloch, died. In 1998, the money was very low: 540 people lost their jobs and many workers were not paid. In 1999, Manchete was sold and went off the air. RedeTV! took its place.","ev":[["1983","The channel starts"],["1984","Xuxa has a children's show"],["1990","Pantanal is a giant success"],["1995","The founder dies"],["1998","540 people lose their jobs"],["1999","The channel goes off the air"]],"words":[["channel","you watch programs on it"],["viewer","a person who watches TV"],["founder","the person who started a company"],["off the air","not on TV anymore"]],"src":[["Wikipedia","https://en.wikipedia.org/wiki/Rede_Manchete"],["DCI","https://www.dci.com.br/dci-mais/cinema-e-tv/por-que-a-tv-manchete-faliu-emissora-exibiu-pantanal/237698"]],"model":false,"logo":"assets/logos/manchete.svg"},{"id":"NOKIA","name":"Nokia","what":"Mobile phones","br":false,"color":"#1E49E2","icon":"phone","story":["Nokia is a company from Finland. It started in 1865, but not with phones: it made paper!","In 2000, it launched the Nokia 3310. People loved it because it was simple and strong. Many people played games on it.","In 2007, Apple launched the iPhone. In 2008, Nokia was still very big: it had about 40% of the smartphone market."],"wrong":"People wanted touch screens and apps. Nokia was slow to change its system, and it lost users fast. In 2014, it sold its phone business to Microsoft. Nokia did not go bankrupt: it still works with networks. In 2016, another company started to make phones with the Nokia name.","ev":[["1865","The company starts. It makes paper!"],["2000","It launches a simple, strong phone: the 3310"],["2007","Apple launches the iPhone"],["2008","It still has about 40% of the market"],["2014","It sells its phone business to Microsoft"],["2016","Another company uses the name on new phones"]],"words":[["paper","you write on it"],["screen","the front of a phone"],["network","a connection between phones"],["market","all the people who buy and sell"]],"src":[["The Irish Times","https://www.irishtimes.com/business/technology/nokia-timeline-1.1514981"],["BetaNews","https://betanews.com/article/flashback-friday-how-nokia-went-from-paper-merchant-supplier-to-mobile-phone-giant"],["Wikipedia","https://en.wikipedia.org/wiki/Nokia"]],"model":false,"logo":"assets/logos/nokia.svg"},{"id":"BLACKBERRY","name":"BlackBerry","what":"Phones with a keyboard","br":false,"color":"#B06BFF","icon":"phone","story":["BlackBerry started in Canada. In 1984, Mike Lazaridis and Douglas Fregin founded a company called Research In Motion.","In 1999, it launched the first BlackBerry: a small machine to send and receive email. In 2002, the first BlackBerry phone arrived. It had a small keyboard with real buttons.","In 2005, BlackBerry Messenger (BBM) arrived. People loved to chat on it. In 2011, about 85 million people used a BlackBerry."],"wrong":"In 2007, Apple launched the iPhone, with a big touch screen and apps. People wanted touch screens, but BlackBerry kept its keyboard for a long time. In 2013, it launched a new system, BlackBerry 10, but it was late. In 2016, it stopped making its own phones. On January 4, 2022, the old BlackBerry phones stopped working.","ev":[["1984","The company starts in Canada"],["1999","The first BlackBerry: email in your pocket"],["2005","BlackBerry Messenger (BBM) starts"],["2007","Apple launches the iPhone"],["2011","About 85 million people use it"],["2016","It stops making its own phones"]],"words":[["keyboard","the buttons with letters"],["email","a message on the internet"],["touch screen","a screen you use with your finger"],["late","after the right time"]],"src":[["Wikipedia","https://en.wikipedia.org/wiki/BlackBerry"],["CTV News","https://www.ctvnews.ca/sci-tech/article/many-blackberry-phones-to-stop-working/"]],"model":false,"logo":"assets/logos/blackberry.svg"},{"id":"MAPPIN","name":"Mappin","what":"Department store in São Paulo","br":true,"color":"#FF6A13","icon":"shop","story":["Mappin was a department store: many shops in one building. It opened in São Paulo in 1913. At first, it was for rich people.","In 1939, it moved to a big building in Praça Ramos, near the Theatro Municipal. It had beautiful shop windows, a famous clock and very popular sales.","In 1982, the owner died and his wife became the new boss. In 1991, Mappin bought five stores from another company, Sears."],"wrong":"The company grew, but the debt grew too. In the 1990s, there was more competition and the management had problems. In 1999, Mappin went bankrupt and closed its stores. In 2019, the name came back, but only as an online shop.","ev":[["1913","The first store opens in São Paulo"],["1939","It moves to Praça Ramos"],["1982","The owner dies"],["1991","It buys five Sears stores"],["1999","The company goes bankrupt"],["2019","The name returns as an online shop"]],"words":[["department store","a big store with many sections"],["shop window","the glass front of a store"],["sale","days with lower prices"],["owner","the person who has the company"]],"src":[["Tecnoblog","https://tecnoblog.net/noticias/mappin-vai-voltar-como-comercio-eletronico/"],["São Paulo Secreto","https://saopaulosecreto.com/voce-se-lembra-do-antigo-mappin/"],["Economic News Brasil","https://economicnewsbrasil.com.br/2025/01/25/mappin-do-luxo-a-falencia-o-imperio-que-ruiu-em-sao-paulo/"]],"model":false,"logo":"assets/logos/mappin.svg"},{"id":"ORKUT","name":"Orkut","what":"Social network","br":true,"color":"#FF9AC9","icon":"chat","story":["Orkut was a social network from Google. It started in January 2004. An engineer called Orkut Büyükkökten created it.","Brazilians loved it! At the end of 2004, 51% of the users were from Brazil. In 2008, the main office moved to Belo Horizonte.","People loved the \"communities\". The biggest one was for people who hate to wake up early."],"wrong":"In 2011, Facebook became bigger than Orkut in Brazil. Friends moved to other networks, and other friends followed. Google tried some changes, but it was late. In June 2014, Google said: \"Orkut will close.\" In September 2014, it closed.","ev":[["Jan 2004","The social network starts"],["End of 2004","51% of the users are from Brazil"],["2008","The office moves to Belo Horizonte"],["2011","Facebook becomes bigger in Brazil"],["Jun 2014","Google says: \"It will close\""],["Sep 2014","The network closes"]],"words":[["social network","a site to talk to friends"],["user","a person who uses a site"],["office","a place where people work"],["follow","to go after someone"]],"src":[["TecMundo","https://www.tecmundo.com.br/redes-sociais/408063-que-fim-levou-o-orkut-a-primeira-grande-rede-social-da-historia.htm"],["SBT News","https://sbtnews.sbt.com.br/noticia/tecnologia/orkut-faz-20-anos"]],"model":false,"logo":"assets/logos/orkut.svg"},{"id":"MSN","name":"MSN Messenger","what":"Chat on the computer","br":false,"color":"#17915A","icon":"chat","story":["MSN Messenger was a chat program from Microsoft. It started on July 22, 1999. You talked to your friends on the computer, in real time.","In 2003, new emoticons, pictures and backgrounds arrived. People wrote a short message next to their name: a song, a joke or a feeling.","In 2005, the name started to change to Windows Live Messenger, but everybody still said “MSN”. In 2009, more than 330 million people used it every month."],"wrong":"Smartphones arrived, and people started to chat on the phone, not on the computer. Social networks had chat too. In 2011, Microsoft bought Skype for 8.5 billion dollars. In November 2012, Microsoft said: “Messenger will close. Use Skype.” In April 2013, Messenger closed.","ev":[["1999","Microsoft launches MSN Messenger"],["2003","New emoticons and pictures arrive"],["2005","A new name: Windows Live Messenger"],["2009","More than 330 million users every month"],["2011","Microsoft buys Skype"],["2013","Messenger closes"]],"words":[["chat","to talk by writing messages"],["contact","a friend on your list"],["emoticon","a small face that shows a feeling"],["replace","to put a new thing in the place of an old one"]],"src":[["Wikipedia","https://en.wikipedia.org/wiki/MSN_Messenger"],["Microsoft (1999)","https://news.microsoft.com/1999/07/21/microsoft-launches-msn-messenger-service/"],["The Next Web","http://thenextweb.com/news/microsoft-emails-messenger-users-to-let-them-know-the-service-is-retiring-on-march-15-and-to-upgrade-to-skype"]],"model":false,"logo":"assets/logos/msn.png"},{"id":"TOYS R US","name":"Toys R Us","what":"Giant toy stores","color":"#FF6A13","icon":"toy","story":["Toys R Us was a chain of giant toy stores. In 1948, Charles Lazarus opened a small shop for baby furniture in Washington, USA.","He saw that parents wanted toys more than furniture. In 1957, he opened the first Toys R Us. It was like a supermarket, but only for toys.","A visit to the store was a special day for many families. In 1994, Lazarus left his job as the boss."],"wrong":"The company had about 5 billion dollars in debt, so it had no money for new ideas. Other stores and the internet sold toys too. In 2017, it asked the courts for help. In 2018, it closed its stores in the USA. In 2021, a new owner said the name would return, inside another store.","ev":[["1948","A small shop for baby furniture opens"],["1957","The first toy supermarket opens"],["1994","The founder leaves his job as the boss"],["2017","It asks the courts for help"],["2018","It closes its stores in the USA"],["2021","A new owner says the name will return"]],"words":[["toy","a thing children play with"],["furniture","tables, chairs and beds"],["debt","money you need to pay back"],["owner","the person who has the company"]],"src":[["History.com","https://www.history.com/news/toys-r-us-closing-legacy"],["Wikipedia","https://en.wikipedia.org/wiki/Toys_%22R%22_Us"]],"logo":"assets/logos/toysrus.svg"},{"id":"BLOCKBUSTER","name":"Blockbuster","what":"Video rental stores","br":false,"color":"#1E49E2","icon":"film","story":["Blockbuster was a chain of stores. People went there to rent films. The first store opened in 1985, in Dallas, USA.","Families loved Friday nights at the store. They walked, talked and chose a film together.","In 1997, a new company started: Netflix. In 2000, Netflix offered to sell itself to Blockbuster. Blockbuster said no. In 2004, Blockbuster had about 9,000 stores in the world. It was the top."],"wrong":"Netflix sent films to people's homes, with no late fees. Blockbuster had about 1 billion dollars in debt. In 2010, it went bankrupt. By 2014, the last company stores were closed. One independent store is still open in Bend, USA.","ev":[["1985","The first store opens in Dallas"],["1997","A new company called Netflix starts"],["2000","The company says no to Netflix"],["2004","It has about 9,000 stores"],["2010","The company goes bankrupt"],["2014","The last company stores are closed"]],"words":[["rent","to pay to use something for some days"],["store","a place where you buy things"],["late fee","money you pay when you are late"],["debt","money you need to pay back"]],"src":[["History.com","https://www.history.com/this-day-in-history/October-19/first-blockbuster-store-opens"],["Business Insider","https://www.businessinsider.in/slideshows/miscellaneous/the-rise-and-fall-of-blockbuster/slidelist/73310925.cms"]],"model":true,"logo":"assets/logos/blockbuster.svg"}];
const BRIEFS={"VARIG":["Varig was a very famous airline in Brazil. It took Brazilians to other countries.",[["Who started Varig, and where?","Varig fundação história"],["What was different about flying with Varig?","Varig serviço de bordo"],["How do people remember Varig? Find one old TV ad.","Varig comercial antigo"],["When did Varig start to fly to other countries?","Varig primeiros voos internacionais"],["When did the money problems get serious?","Varig crise dívidas"],["What happened to Varig in the end?","Varig venda falência"]]],"PLAYCENTER":["Playcenter was a big amusement park in São Paulo. Many adults in Brazil went there on school trips.",[["Who opened Playcenter, and when?","Playcenter história fundador"],["Which ride was the most famous? When did it arrive?","Playcenter montanha-russa Looping Star"],["What was “Noites do Terror”, and why did people love it?","Playcenter Noites do Terror"],["How many people visited the park? Find one number.","Playcenter visitantes milhões"],["Which new places and hobbies took the visitors away?","Playcenter por que fechou concorrência"],["When did it close, and what came after?","Playcenter fechamento retorno"]]],"KODAK":["Kodak made cameras and film. For many years, a family photo was a Kodak photo.",[["Who started Kodak, and what was the first cheap camera?","George Eastman Kodak Brownie camera"],["How did people take and print photos with film?","how film cameras work Kodak"],["Why did families love Kodak? Find one old ad.","Kodak moment old ad"],["When did Kodak sell more than all the others? Find one number.","Kodak market share film peak"],["Who made the first digital camera? What did Kodak do with it?","Steven Sasson first digital camera"],["What happened to Kodak in the end? Does it exist today?","Kodak bankruptcy today"]]],"GURGEL":["Gurgel was a car company with a big dream: a car made 100% in Brazil.",[["Who was João Gurgel, and when did he start?","João Gurgel história fundação"],["What was special about the Itaipu?","Gurgel Itaipu carro elétrico"],["Who bought Gurgel cars, and why?","Gurgel fãs clube BR-800"],["How many cars did Gurgel make? Find one number.","Gurgel quantos carros produziu"],["Which other car became a big problem for Gurgel?","Gurgel BR-800 concorrente popular imposto"],["When did the factory close, and why?","Gurgel falência fábrica"]]],"GRADIENTE":["Gradiente was a Brazilian company of sound systems and video games.",[["Where and when did Gradiente start?","Gradiente empresa história fundação"],["Which video game did it make in Brazil?","Gradiente Phantom System"],["Why do people collect Gradiente products today?","Gradiente colecionadores som antigo"],["What did Gradiente do with Nintendo?","Gradiente Playtronic Nintendo"],["Gradiente and Apple wanted the same name. Which name, and why?","Gradiente iphone nome Apple"],["What happened to Gradiente in the end?","Gradiente recuperação judicial"]]],"TV MANCHETE":["Manchete was a Brazilian TV channel. Your parents probably watched it when they were young.",[["Who started TV Manchete, and when?","TV Manchete Adolpho Bloch inauguração"],["Which famous person had a children’s show there?","TV Manchete programa infantil"],["Which Japanese heroes did kids love on Manchete?","TV Manchete tokusatsu anime"],["Which telenovela was a giant success?","TV Manchete novela maior audiência"],["When did the workers stop receiving money?","TV Manchete crise salários greve"],["When did it go off the air? What took its place?","TV Manchete fim sucessora"]]],"NOKIA":["Nokia is a company from Finland. For many years, it was the king of mobile phones.",[["What did Nokia make before phones?","Nokia history before phones"],["Why was the Nokia 3310 so famous?","Nokia 3310 launch"],["What did people do with their Nokia?","Nokia Snake game ringtone"],["When did Nokia sell more phones than all the others? Find one number.","Nokia market share peak"],["Which new phone changed everything? What was different?","Nokia iPhone touch screen"],["Who bought the phone business? What does Nokia do today?","Nokia sold phone business today"]]],"BLACKBERRY":["BlackBerry made phones with a small keyboard. Before the iPhone, it was the phone of business people and of many teenagers.",[["Who started the company, and where?","BlackBerry RIM história fundação Canadá"],["What was special about a BlackBerry phone?","BlackBerry teclado email"],["Why did people love BBM?","BBM BlackBerry Messenger"],["How many people used BlackBerry at the top? Find one number.","BlackBerry usuários pico"],["Which new phone changed everything? What was different?","BlackBerry iPhone tela touch"],["When did BlackBerry stop making phones? What does it do today?","BlackBerry para de fabricar celulares"]]],"MAPPIN":["Mappin was a famous department store in the center of São Paulo: many shops in one building.",[["When did Mappin open, and who were its first customers?","Mappin história loja São Paulo"],["What was new in this store? Look at the shop windows.","Mappin vitrines novidades"],["What do people remember? Find the song of the old ads.","Mappin jingle liquidação"],["When did it move to the big building near the Theatro Municipal?","Mappin Praça Ramos prédio"],["When did the debts start to grow?","Mappin dívidas anos 1990"],["When did it close? Did the name come back?","Mappin falência volta online"]]],"ORKUT":["Orkut was a social network from Google. In Brazil, almost everybody had a profile.",[["Who created Orkut? Why does it have this name?","Orkut Büyükkökten história"],["What were “communities” and “scraps”?","Orkut comunidades scraps como funcionava"],["Which communities were the funniest? Find one.","Orkut comunidades engraçadas"],["How many users were from Brazil? Find one number.","Orkut porcentagem usuários brasileiros"],["Which other network became bigger? When?","Facebook ultrapassa Orkut Brasil"],["When did Orkut close? What did Google say?","fim do Orkut Google anúncio"]]],"MSN":["MSN Messenger was a chat program on the computer. Your parents probably used it after school or after work.",[["Who made MSN Messenger, and when did it start?","MSN Messenger lançamento Microsoft 1999"],["How did it work? What could you do on it?","MSN Messenger como funcionava"],["What did people love? Look for the “nudge” and the emoticons.","MSN chamar atenção emoticons"],["How many people used it at the top? Find one number.","MSN Messenger usuários 2009"],["Which apps took its place? Why?","fim do MSN Skype celular"],["When did it close? What did Microsoft say?","MSN Messenger fim 2013"]]],"TOYS R US":["Toys R Us was a chain of giant toy stores. For many kids, it was the best place in the world.",[["Who started it, and what did the first shop sell?","Charles Lazarus Toys R Us first store"],["What was new in this store? Think of a supermarket.","Toys R Us toy supermarket history"],["Why did kids love it? Find one old ad.","Toys R Us kid commercial"],["How many stores did it have? Find one number.","Toys R Us number of stores"],["Where did people start to buy toys?","Toys R Us Walmart Amazon competition"],["When did the stores close? Did it come back?","Toys R Us bankruptcy return"]]],"BLOCKBUSTER":["Blockbuster was a chain of video stores. Families went there to rent films for the weekend.",[["When and where did the first store open?","first Blockbuster store"],["How did people rent a film? What was a “late fee”?","how Blockbuster worked late fees"],["Why was Friday night special at Blockbuster?","Blockbuster Friday night memories"],["How many stores did it have at the top? Find one number.","Blockbuster number of stores peak"],["Which small company did Blockbuster refuse to buy?","Blockbuster refused to buy Netflix"],["When did it go bankrupt? How many stores are open today?","last Blockbuster store"]]]};
const LESSONS=[
 {
  "n": 1,
  "name": "Adapt or Fall",
  "q": "Why do strong things fall?",
  "desc": "Meet the project. Then build the tallest paper tower you can with your group.",
  "out": "A paper tower",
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
    "cl": "Class start: iPad, sketchbook, header and the Day Task",
    "steps": [
     "iPad on the table.",
     "Sketchbook open. Write the header.",
     "Day Task: Draw the tallest thing you know."
    ],
    "done": "Day Task done.",
    "you": "At the door: tells each student the group.",
    "adult": "Gives the sketchbooks and helps with the header."
   },
   {
    "k": "teach",
    "min": 15,
    "cl": "See the exhibition, learn the silence signal, hear the challenge",
    "steps": [
     "Look at the TV.",
     "Hand up = silence.",
     "Listen to the challenge."
    ],
    "done": "You know the challenge.",
    "you": "Shows the exhibition. Practices the silence signal twice. Shows the challenge.",
    "adult": "Puts 6 sheets and 1 m of tape on the side table for each group."
   },
   {
    "k": "own",
    "min": 7,
    "cl": "Plan their own tower in the sketchbook, without touching the paper",
    "steps": [
     "Do not touch the paper.",
     "Draw your tower.",
     "Write 2 labels: top, base."
    ],
    "done": "One tower drawing.",
    "you": "Keeps the time. Gives no tips.",
    "adult": "Watches that nobody touches the paper.",
    "t": "On your own"
   },
   {
    "k": "group",
    "min": 43,
    "cl": "Show the plans, choose one, build in 25 min and measure",
    "steps": [
     "Show your drawing.",
     "Choose one idea.",
     "Build it together."
    ],
    "done": "It stands for 10 seconds.",
    "early": "Make it taller.",
    "you": "Walks around and gives no tips. Says when 5 min are left. Measures every tower and types the height on the TV.",
    "adult": "Checks the rules: 6 sheets and 1 m of tape. Takes photos."
   },
   {
    "k": "close",
    "min": 15,
    "cl": "One question to answer on the iPad",
    "steps": [
     "Draw your group’s tower and the height.",
     "Answer the question.",
     "Show it to the teacher."
    ],
    "you": "Models one sentence with “because” on the board. Closes with the hook.",
    "adult": "Stamps the sketchbooks."
   }
  ],
  "day": "Draw the tallest thing you know.",
  "ask": "Why did your tower stand or fall?",
  "ex": {
   "t": "pick",
   "o": [
    "The base",
    "The shape",
    "The tape",
    "The teamwork"
   ],
   "why": "Why? One sentence."
  }
 },
 {
  "n": 2,
  "name": "Case Detectives",
  "q": "How does a famous company disappear?",
  "desc": "Your group gets a famous company that disappeared. Find its story, year by year.",
  "out": "Our company story",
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
    "min": 10,
    "cl": "Class start: iPad, sketchbook, header and the Day Task",
    "steps": [
     "iPad on the table.",
     "Sketchbook open. Write the header.",
     "Day Task: Write one brand you use every day. Will it exist in 20 years?"
    ],
    "done": "Day Task done.",
    "you": "Listens to 3 answers.",
    "adult": "Takes attendance."
   },
   {
    "k": "teach",
    "min": 17,
    "cl": "See the 9,000 lights go out, watch the video, vote, draw the companies on the iPad, learn the six roles and watch role 4 step by step",
    "steps": [
     "Look at the TV.",
     "Draw your company. Choose one with your group.",
     "Find your role."
    ],
    "done": "You know your company and role.",
    "you": "Shows the lights, the video and the vote. Each student draws a company on the iPad and the group chooses one. Presents the six detectives: each role stands up. Models role 4 with Blockbuster.",
    "adult": "Checks that each group chose one company and each student has a role."
   },
   {
    "k": "own",
    "min": 30,
    "cl": "Research their own question alone, write the fact with the year and the websites they visited, and answer 3 more questions",
    "steps": [
     "Search on Google.",
     "Write the answer, the year and the websites.",
     "Answer 3 more questions."
    ],
    "done": "One answer, a year, the websites, 3 more answers.",
    "early": "Help a friend. Do not answer for them.",
    "you": "Walks around: “Show me the website.”",
    "adult": "Stays with students who are stuck. Checks the years with the answer key."
   },
   {
    "k": "group",
    "min": 15,
    "cl": "What did our group find out? Each role reads their finding, 1 to 6. Everybody writes one word for each role, then the story of the company in 3 sentences",
    "steps": [
     "Read your finding. Role 1 first.",
     "Listen. Write one word for each role.",
     "Write the story: 3 sentences."
    ],
    "done": "Everybody wrote the story.",
    "early": "Tell the story without reading.",
    "you": "Listens to half of the groups.",
    "adult": "Listens to the other half and stamps."
   },
   {
    "k": "show",
    "min": 10,
    "cl": "Each group tells its story: one sentence for each role, 1 to 6",
    "steps": [
     "Stand up, role 1 to 6.",
     "Say one sentence each."
    ],
    "done": "Every group told its story.",
    "you": "Calls each group and keeps the 30 seconds.",
    "adult": "Writes each company and its bad moment on the board."
   },
   {
    "k": "close",
    "min": 8,
    "cl": "One question to answer on the iPad",
    "steps": [
     "Answer the question.",
     "Show it to the teacher.",
     "Role 2 returns the material."
    ],
    "you": "Closes with the hook.",
    "adult": "Checks the tables."
   }
  ],
  "day": "Write one brand you use every day. Will it exist in 20 years?",
  "ask": "What was the bad moment of your company?",
  "ex": {
   "t": "open"
  }
 },
 {
  "n": 3,
  "name": "The Domino Effect",
  "q": "Who pushed the first domino?",
  "desc": "One problem led to the next. Find the six dominoes that made your company fall.",
  "out": "A domino chain",
  "words": [
   "because",
   "so",
   "debt",
   "competitor"
  ],
  "date": "2027-03-01",
  "open": true,
  "co": true,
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
    "min": 10,
    "cl": "Class start: iPad, sketchbook, header and the Day Task",
    "steps": [
     "iPad on the table.",
     "Sketchbook open. Write the header.",
     "Day Task: Why did your company disappear? Write one guess."
    ],
    "done": "Day Task done.",
    "you": "Listens to 3 guesses.",
    "adult": "Takes attendance."
   },
   {
    "k": "teach",
    "min": 12,
    "cl": "Watch the Blockbuster dominoes fall and learn the six domino questions",
    "steps": [
     "Look at the TV.",
     "Find your domino."
    ],
    "done": "You know your domino question.",
    "you": "Pushes the Blockbuster dominoes on the TV and reads each one with “so”. Shows one fact and one opinion.",
    "adult": "Gives one square of paper (15 × 15 cm) to each student."
   },
   {
    "k": "own",
    "min": 28,
    "cl": "Answer their domino question with their lesson 2 notes or Google, write the website that proves it, then fold the origami domino and write on it",
    "steps": [
     "Read your question.",
     "Find the answer and the website.",
     "Fold your domino. Write on it."
    ],
    "done": "Answer, proof and domino.",
    "early": "Help the next domino.",
    "you": "Asks: “How do you know? Which website?”",
    "adult": "Stays with the 2 weaker groups."
   },
   {
    "k": "group",
    "min": 25,
    "cl": "Put the dominoes 1 to 6 in order, read the chain, fix it and make it fall",
    "steps": [
     "Put the dominoes in order: 1 to 6.",
     "Read the chain with “so”.",
     "Push the first one!"
    ],
    "done": "All six fall in order.",
    "early": "Which domino could the company stop?",
    "you": "Listens to each chain and stamps.",
    "adult": "Helps to stand the dominoes up."
   },
   {
    "k": "close",
    "min": 15,
    "cl": "One question to answer on the iPad",
    "steps": [
     "Giant line: all the groups.",
     "Answer the question.",
     "Show it to the teacher."
    ],
    "you": "Leads the giant line. Closes with the hook.",
    "adult": "Films the giant line. Keeps one domino per group."
   }
  ],
  "day": "Why did your company disappear? Write one guess.",
  "ask": "Which domino could the company stop?",
  "ex": {
   "t": "pick",
   "o": [
    "The Push",
    "The People",
    "The Money",
    "The Decision",
    "The Bad Moment",
    "The End"
   ],
   "why": "Why? One sentence."
  }
 },
 {
  "n": 4,
  "name": "Front Page",
  "q": "Can you tell this story in 10 seconds?",
  "desc": "Tell the story of your company on one big panel. People must get it in 10 seconds.",
  "out": "Panel 01",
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
    "min": 10,
    "cl": "Class start: iPad, sketchbook, header and the Day Task",
    "steps": [
     "iPad on the table.",
     "Sketchbook open. Write the header.",
     "Day Task: Make it a headline: 5 words or less."
    ],
    "done": "Day Task done.",
    "you": "Reads 3 headlines aloud. The class chooses the best one.",
    "adult": "Takes attendance."
   },
   {
    "k": "teach",
    "min": 12,
    "cl": "See a front page for 5 seconds and the model of Panel 01, one part for each role",
    "steps": [
     "Look at the TV.",
     "Find your part of the panel."
    ],
    "done": "You know your part.",
    "you": "Shows a front page for 5 seconds. Shows Panel 01, the six parts and one Blockbuster part.",
    "adult": "Cuts 1 white A4 into 6 cards for each group and gives 1 black A4 card."
   },
   {
    "k": "own",
    "min": 30,
    "cl": "Make a mind map of their part with the 5 journalist questions, sketch their part of Panel 01, then marker on the card",
    "steps": [
     "Mind map: 5 questions.",
     "Sketch your part.",
     "Marker on your card. Big!"
    ],
    "done": "Readable from 2 meters.",
    "early": "Help the slowest part.",
    "you": "English table: checks the English of each part.",
    "adult": "Glue table."
   },
   {
    "k": "group",
    "min": 20,
    "cl": "Read the headlines, vote, write the winner and glue the panel",
    "steps": [
     "Vote for one headline.",
     "Glue the 6 parts in order.",
     "Go 2 meters back. Can you read it?"
    ],
    "done": "Panel 01 is complete.",
    "you": "Checks each panel from 2 meters.",
    "adult": "Helps with the glue."
   },
   {
    "k": "show",
    "min": 8,
    "cl": "The 10-second test: role 4 holds up the panel and the class says what they remember",
    "steps": [
     "Role 4, hold up the panel.",
     "The class looks for 10 seconds."
    ],
    "done": "Every panel passed the test.",
    "you": "Counts 10 seconds for each panel.",
    "adult": "Takes a photo of each panel."
   },
   {
    "k": "close",
    "min": 10,
    "cl": "One question to answer on the iPad",
    "steps": [
     "Look at all the panels.",
     "Answer the question.",
     "Show it to the teacher."
    ],
    "you": "Closes with the hook for next class.",
    "adult": "Keeps the panels in the class folder."
   }
  ],
  "day": "Make it a headline: 5 words or less.",
  "ask": "How clear is the headline of your panel?",
  "ex": {
   "t": "scale",
   "min": 1,
   "max": 5,
   "lo": "Not clear",
   "hi": "Very clear",
   "why": "Write your headline."
  },
  "dayx": "In 2000, the boss of Blockbuster said no when Netflix offered to sell the company for 50 million dollars."
 },
 {
  "n": 5,
  "name": "Time Machine",
  "q": "Could your company be saved?",
  "desc": "Go back in time. Imagine one decision that could save your company. Tell the other ending as a comic.",
  "out": "A comic: The Other Ending",
  "words": [
   "if",
   "could",
   "decide (decided)",
   "save"
  ],
  "date": "2027-03-15",
  "open": true,
  "co": true,
  "refs": [],
  "mo": [
   {
    "k": "start",
    "min": 10,
    "cl": "Class start: iPad, sketchbook, header and the Day Task",
    "steps": [
     "iPad on the table.",
     "Sketchbook open. Write the header.",
     "Day Task: You have a time machine. What would you tell the boss of your company?"
    ],
    "done": "Day Task done.",
    "you": "Listens to 3 answers.",
    "adult": "Takes attendance."
   },
   {
    "k": "teach",
    "min": 15,
    "cl": "Go back to Blockbuster in 2000, see real companies that changed in time, learn Crazy 6 and the comic",
    "steps": [
     "Look at the TV.",
     "Find your lens question."
    ],
    "done": "You know your lens and your panel.",
    "you": "The time machine: Blockbuster in 2000. Shows companies that changed in time. Models Crazy 6 and one panel of the comic.",
    "adult": "Gives one card to each student and one cardboard to each group."
   },
   {
    "k": "own",
    "min": 20,
    "cl": "Crazy 6: six quick ideas in six minutes from their lens question, circle the best one and tell it to the group",
    "steps": [
     "Read your lens question.",
     "Crazy 6: 6 ideas, 6 minutes.",
     "Circle the best one."
    ],
    "done": "6 ideas, one circled.",
    "early": "Draw a seventh idea.",
    "you": "Keeps the 6 minutes on the TV: “Next idea!” every minute.",
    "adult": "Helps students who are stuck: “What would the customers want?”"
   },
   {
    "k": "group",
    "min": 30,
    "cl": "Choose ONE idea, plan the 6 panels, sketch the panel in the sketchbook, draw it on the card and glue the comic on the cardboard",
    "steps": [
     "Choose ONE idea together.",
     "Sketch your panel. Then draw it on the card.",
     "Glue the 6 cards in order."
    ],
    "done": "The comic is on the cardboard.",
    "early": "Write the lesson under the comic.",
    "you": "Asks each group: “Could they do it in that year?”",
    "adult": "Gives markers and glue. Checks the order of the panels."
   },
   {
    "k": "show",
    "min": 8,
    "cl": "Comic gallery: each group reads its comic aloud, panel 1 to 6, and its lesson",
    "steps": [
     "Hold up the cardboard.",
     "Read your balloon, panel 1 to 6."
    ],
    "done": "Every group read its comic.",
    "you": "Calls each group and keeps the time.",
    "adult": "Takes a photo of each comic."
   },
   {
    "k": "close",
    "min": 7,
    "cl": "One question to answer on the iPad",
    "steps": [
     "Count your stamps: lessons 1 to 5.",
     "Answer the question.",
     "Show it to the teacher."
    ],
    "you": "Keeps the comics for the exhibition. Closes the research.",
    "adult": "Checks the sketchbooks of 3 groups."
   }
  ],
  "day": "You have a time machine. What would you tell the boss of your company?",
  "ask": "What helps a company survive? Put them in order.",
  "ex": {
   "t": "rank",
   "o": [
    "Listening to customers",
    "New technology",
    "A brave boss",
    "A good price"
   ]
  }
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
 /* lesson 2: 3 more questions per role, after the first answer */
 FOLLOW:[
 [
  "What year did it start?",
  "What did it sell first?",
  "What was the first product? Draw it."
 ],
 [
  "How did people use it?",
  "What was new about it?",
  "What did it look like? Draw it."
 ],
 [
  "Who used it? Kids, teens or adults?",
  "What do people remember about it?",
  "What did people love?"
 ],
 [
  "What year was it at the top?",
  "What is one more big number?",
  "Who was its big rival?"
 ],
 [
  "What new thing arrived?",
  "Why was the new thing better?",
  "Did the company change fast or slow?"
 ],
 [
  "What year did it end?",
  "What happened to the workers or users?",
  "Does the name exist today?"
 ]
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
 /* lesson 3: the Blockbuster example of each domino [one sentence, the 3 words on the domino] */
 DOMEX:[
 [
  "In 1999, Netflix started to send DVDs to people’s homes.",
  "DVDs by mail"
 ],
 [
  "People stopped going to the store. They watched films at home.",
  "people stayed home"
 ],
 [
  "Every year, Blockbuster made less money.",
  "less money"
 ],
 [
  "In 2000, the boss said no to buying Netflix.",
  "boss said no"
 ],
 [
  "In 2010, Blockbuster owed almost 1 billion dollars.",
  "too much debt"
 ],
 [
  "In 2010, Blockbuster went bankrupt. Today, one store is open.",
  "bankrupt in 2010"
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
 /* lesson 4: the mind map of each part, the 5 journalist questions (Who, What, When, Where, Why); {co} = the company */
 MAP5:[
 [
  "Who started {co}?",
  "What did it sell or make first?",
  "When did it start?",
  "Where did it start? Which city?",
  "Why did people need it?"
 ],
 [
  "Who bought it?",
  "What was the most famous product?",
  "When was it the most popular?",
  "Where did people buy or use it?",
  "Why was it different?"
 ],
 [
  "Who loved {co}? Kids, teens, families?",
  "What did people do with it?",
  "When did people use it?",
  "Where did people have fun with it?",
  "Why do people still remember it?"
 ],
 [
  "Who was the big rival?",
  "What is the biggest number?",
  "When was {co} at the top?",
  "Where was it big? Brazil, the world?",
  "Why was it the best?"
 ],
 [
  "Who brought the new thing?",
  "What new thing arrived?",
  "When did it arrive?",
  "Where did people go instead?",
  "Why was the new thing better?"
 ],
 [
  "Who lost? Workers, users, owners?",
  "What happened in the end?",
  "When did it end?",
  "Where is {co} today?",
  "Why did it fall? One reason."
 ]
],
 /* lesson 4: the Blockbuster example of each part, as it looks on the panel [headline, one line, drawing] */
 CARD6:[
 [
  "A VIDEO STORE IS BORN",
  "Dallas, 1985: the first Blockbuster opens.",
  "the first store"
 ],
 [
  "RENT A FILM FOR THE WEEKEND",
  "Families rented VHS tapes, and later DVDs.",
  "a VHS tape"
 ],
 [
  "FRIDAY NIGHT AT BLOCKBUSTER",
  "Families chose a film and popcorn together.",
  "a family with popcorn"
 ],
 [
  "9,000 STORES!",
  "In 2004, Blockbuster was the king of video.",
  "the big number"
 ],
 [
  "NETFLIX SENDS DVDS HOME",
  "From 1999, people got films by mail. No store!",
  "a DVD in an envelope"
 ],
 [
  "BLOCKBUSTER GOES BANKRUPT",
  "2010: the stores close. Only one is open today.",
  "the last store"
 ]
],
 /* lesson 5: the lens of each role [question ({co} = the company), a real company that changed in time, the panel of the comic] */
 LENS6:[
 [
  "What brave decision could the boss of {co} take?",
  "In 2004, LEGO almost went bankrupt. The new boss made a hard choice: fewer toys, back to the bricks.",
  "Panel 1: the boss decides"
 ],
 [
  "What new product could {co} make?",
  "Nintendo started in 1889 with playing cards. Later, it made video games.",
  "Panel 2: the new product"
 ],
 [
  "What did the customers of {co} really want?",
  "LEGO asked its fans: “Which set do you want?” Today, fans send ideas and vote.",
  "Panel 3: the customers"
 ],
 [
  "How could {co} make money again?",
  "In 2003, people got songs for free on the internet. Apple sold them for 99 cents, and people paid.",
  "Panel 4: the money"
 ],
 [
  "What new technology could {co} use?",
  "Netflix sent DVDs by mail. In 2007, it started streaming on the internet.",
  "Panel 5: the technology"
 ],
 [
  "What good news could people read about {co}?",
  "LEGO came back. In 2014, it was the biggest toy company in the world.",
  "Panel 6: the good news"
 ]
],
 /* lesson 5: the 3 questions to sketch each panel */
 PANEL3:[
 [
  "What year is it?",
  "What does the boss say?",
  "Who is surprised?"
 ],
 [
  "What does the product look like?",
  "What is its name?",
  "Who uses it first?"
 ],
 [
  "Who are the customers?",
  "What do they say?",
  "How do they feel?"
 ],
 [
  "What number goes up?",
  "Who pays, and for what?",
  "What does the boss say?"
 ],
 [
  "What is the new technology?",
  "Where do people use it?",
  "What is easier now?"
 ],
 [
  "What is the headline?",
  "What year is it?",
  "Who reads the news?"
 ]
],
 MOMENTS:{"start":"Class start","teach":"Watch and listen","own":"My role","group":"With my group","show":"Show the class","close":"Before you leave"},
 /* lessons 2-5: a new role for each number, in every lesson. [name, what the role does with the group, icon of lesson.html] */
 ROLES:{
 "2":[
  ["Beginning Detective","Read your finding first.","lead"],
  ["Product Detective","Get the material. Return it at the end.","box"],
  ["Fan Detective","Ask: what did people love?","ask"],
  ["Numbers Detective","Keep the time: 1 minute for each role.","timer"],
  ["Change Detective","Check: every finding has a year.","check"],
  ["Ending Detective","Read the end last. Take a photo of the story.","camera"]],
 "3":[
  ["The Push","Stand your domino first. Push it at the end!","push"],
  ["The People","Get the paper. Return the material.","box"],
  ["The Money","Read the chain aloud, with “so”.","lead"],
  ["The Decision","Ask: which domino could the company stop?","ask"],
  ["The Bad Moment","Check: every domino has a website.","check"],
  ["The End","Film the dominoes falling.","camera"]],
 "4":[
  ["History","Run the headline vote.","vote"],
  ["Products","Get the glue and the black card.","box"],
  ["Lifestyle","Write the winning headline big.","marker"],
  ["Business","Hold up the panel for the 10-second test.","mic"],
  ["Technology","Check the English of every part.","check"],
  ["Breaking News","Take a photo of the panel.","camera"]],
 "5":[
  ["CEO","Write our lesson under the comic: 6 words or less.","write"],
  ["Inventor","Get the cards and markers. Return them.","box"],
  ["Customer Voice","Check: every panel has a balloon.","ask"],
  ["Money Expert","Keep the time: 10 minutes to draw.","timer"],
  ["Tech Scout","Check the English of every balloon.","check"],
  ["Reporter","Glue the cards in order. Take the photo.","camera"]]},
 /* My role: 4 or 5 steps per lesson. t = text, i = icon (lesson.html), r = only these roles (0 to 5); {job} = the role's line of ROLES */
 DO:{
 "1": [
  {
   "t": "Draw your tower plan.",
   "i": "draw"
  },
  {
   "t": "Show your group. Choose one plan.",
   "i": "group"
  },
  {
   "t": "Build it and measure it.",
   "i": "build"
  },
  {
   "t": "Draw it in your sketchbook.",
   "i": "book"
  }
 ],
 "2": [
  {
   "t": "Google your question. Write the answer and the year.",
   "i": "search"
  },
  {
   "t": "Write the websites you visited.",
   "i": "web"
  },
  {
   "t": "Answer the 3 more questions.",
   "i": "ask"
  },
  {
   "t": "Group: write 1 word for each role, then your story.",
   "i": "listen"
  },
  "{job}"
 ],
 "3": [
  {
   "t": "Answer your question. Use your notes or Google.",
   "i": "search"
  },
  {
   "t": "How do you know? Write the website.",
   "i": "web"
  },
  {
   "t": "Fold your domino. Write on it.",
   "i": "fold"
  },
  {
   "t": "Group: dominoes in order. Push the first one!",
   "i": "push"
  },
  "{job}"
 ],
 "4": [
  {
   "t": "Mind map: answer the 5 questions.",
   "i": "map"
  },
  {
   "t": "Sketch your part: headline, drawing, number.",
   "i": "draw"
  },
  {
   "t": "Show a friend. Then marker on your card. Big!",
   "i": "marker"
  },
  {
   "t": "Group: vote for the headline. Glue the parts.",
   "i": "vote"
  },
  "{job}"
 ],
 "5": [
  {
   "t": "Crazy 6: 6 ideas in 6 minutes. Circle the best.",
   "i": "six"
  },
  {
   "t": "Group: choose ONE idea. Plan the 6 panels.",
   "i": "vote"
  },
  {
   "t": "Sketch your panel. Answer the 3 questions.",
   "i": "draw"
  },
  {
   "t": "Draw your panel on the card. Big and clear!",
   "i": "marker"
  },
  "{job}"
 ]
},
 /* lesson 3: everybody folds the same origami domino */
 ORI:{video:"https://www.youtube.com/watch?v=rmsP43IWHUw",need:["A square of paper: 15 × 15 cm","Your pen"],
  /* after folding: the question each role answers on its domino, in its own words (number + 3 words) */
  q:["What new thing changed everything?","So what did the customers do?","So what happened to the money?","So what did the boss decide?","So what was the worst moment?","So how did it end?"]},
 /* one colour per role, 1 to 6 */
 ROLEC:["#FF6B6B","#FFB020","#3DB2FF","#B06BFF","#2EC27E","#FF7AC6"],
 CAL:["2027-02-15","2027-02-22","2027-03-01","2027-03-08","2027-03-15","2027-03-29","2027-04-05","2027-04-12","2027-04-19","2027-04-26","2027-05-03","2027-05-10","2027-05-17","2027-08-02","2027-08-09","2027-08-16","2027-08-23"],WILD:"2027-05-24",
 PH:[["Failed Success",1,5],["Idea to Business",6,13],["The Launch",14,17]],
 EXPO:["2027-08-28","2027-08-29"],
 /* criteria: [name, 1 not yet, 2 almost, 3 done] */
 RUB:[["Sketchbook","Pages missing or empty.","Pages there, but parts missing.","Every page complete: header, zones, every box answered."],["English","No answer in English.","Short answers in English, with help.","Answers of their own, in English, with the words of the day."],["Teamwork","Does not do their part, or disturbs the group.","Does their part when somebody reminds them.","Does their part alone and helps a classmate."],["Research","Answer with no year or no website.","Fact with a year or a website, but not both.","Fact with a year and the websites the student visited."]],
 /* which criteria are graded in each lesson (index in RUB). Lessons not listed: 0,1,2.
    Failed Success: lessons 1, 3 and 4 only mark exceptions; lesson 2 grades Research; lesson 5 closes the phase. */
 RUBL:{1:[],2:[3],3:[],4:[],5:[0,1,2]},
 /* how to give a criterion in one lesson */
 RUBX:{"5":{"0":"Count the stamps: 0-2 = 1, 3-4 = 2, 5 = 3.","1":"Read the answers of lessons 1 to 5 in the sketchbook.","2":"Give it to the whole group. Change one student if needed."}},
 SB:{"url":"https://imodobxbarcsjylvitxt.supabase.co","key":"sb_publishable_jkHrLZkNR4Zh3XtHEgpTMA_JnMMpG6w"}
};
window.CASES=CASES;
})();
