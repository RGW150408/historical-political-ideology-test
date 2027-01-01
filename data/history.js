/* Historical development of each ideology, keyed by ideology id. Each ideology's
   "eras" lists only periods where it existed as a recognisable current;
   earlier roots are described here and never used for test matching.
   Years are approximate. */
export const HISTORY = {
"anarcho-communism": {
"originYear": 1750,
"emergenceYear": 1857,
"origins": "Enlightenment critiques of property; communal and utopian socialist thought",
"emergence": "Déjacque in the 1850s; a distinct current in the anti-authoritarian International, c.1876–80",
"development": "Kropotkin from the 1880s; mass influence in Spain and Ukraine, 1917–39",
"source": [
"Robert Graham, Anarchism and the First International",
"https://link.springer.com/doi/10.1007/978-3-319-75620-2_19"
],
"note": "The position took shape inside the anti-authoritarian International in the late 1870s, among several writers (Kropotkin, Malatesta, Cafiero, Reclus). It was only applied briefly and locally, in wartime Ukraine and Spain, so there is little evidence of how it would work over time or at scale."
},
"anarcho-syndicalism": {
"originYear": 1864,
"emergenceYear": 1895,
"origins": "Anti-authoritarian wing of the First International",
"emergence": "French revolutionary syndicalism, 1890s",
"development": "CNT in Spain; IWA founded 1922",
"note": "Its programme is well recorded through unions such as Spain’s CNT, but practice in 1936–39 was shaped by civil war, including the CNT joining the government. That makes it hard to separate doctrine from emergency choices."
},
"anarcho-collectivism": {
"originYear": 1840,
"emergenceYear": 1868,
"origins": "Proudhon's mutualism",
"emergence": "Bakunin and allies in the First International, late 1860s",
"development": "Strong in Spain until the 1880s; later mostly absorbed by other currents",
"note": "It led anarchist thought only briefly, from the late 1860s until communism displaced it in the following decades. Bakunin wrote little about the future economy, and the fullest outline is Guillaume’s essay of 1874, so several values rest on a small body of text."
},
"mutualism": {
"originYear": 1793,
"emergenceYear": 1840,
"origins": "Owenite and French workers' cooperation",
"emergence": "Proudhon, What is Property? (1840)",
"development": "Mid-19th century; modern revival",
"note": "Proudhon’s writing spans decades and changed over time. His People’s Bank of 1849 was shut down before it could operate at scale, so the central proposal was never tested as designed."
},
"egoist-anarchism": {
"originYear": 1830,
"emergenceYear": 1844,
"origins": "Young Hegelian debates",
"emergence": "Stirner, The Ego and Its Own (1844); 'anarchist' label applied later",
"development": "Revival by individualist anarchists from the 1890s",
"note": "Stirner’s one major book (1844) offers no political programme and sketches the “union of egoists” only briefly. Its use as an anarchism was developed largely by later readers."
},
"insurrectionary-anarchism": {
"originYear": 1830,
"emergenceYear": 1876,
"origins": "Blanquist and Bakuninist insurrectionism",
"emergence": "Italian anarchists' 'propaganda by the deed', 1870s",
"development": "Galleani circle; theorised again by Bonanno from the 1970s",
"note": "It favours small informal groups and rejects permanent organisations and fixed programmes. Much of the record is pamphlets and anonymous statements, and insurrectionists disagree among themselves."
},
"green-anarchism": {
"originYear": 1860,
"emergenceYear": 1970,
"origins": "Reclus, Thoreau and naturist anarchism",
"emergence": "Radical environmental anarchism, 1970s",
"development": "1980s–2000s journals and direct action",
"note": "It is a loose current carried mainly by small magazines and activist networks, with positions ranging from social ecology’s neighbours to rejection of civilisation. One set of scores cannot fit them all."
},
"anarcho-primitivism": {
"originYear": 1750,
"emergenceYear": 1975,
"origins": "Romantic critiques of civilisation",
"emergence": "Perlman and Zerzan, 1970s–80s",
"development": "1990s onwards",
"note": "It rests on contested readings of anthropology about life before agriculture, and proposes few institutions. Values on economics and government are therefore inferred more than stated."
},
"queer-anarchism": {
"originYear": 1890,
"emergenceYear": 1970,
"origins": "Early anarchist defences of sexual freedom",
"emergence": "Gay liberation era; specifically 'queer' from about 1990",
"development": "Zines and networks since the 1990s",
"note": "It is recent and found mainly in edited collections and activist writing, with no shared programme or institutions. Its editors deliberately avoid fixed definitions."
},
"anarcha-feminism": {
"originYear": 1870,
"emergenceYear": 1970,
"origins": "Goldman, de Cleyre and Mujeres Libres",
"emergence": "Named current within second-wave feminism, c.1970",
"development": "1970s onwards",
"note": "The label was applied later to earlier figures such as Goldman, and groups such as Mujeres Libres did not all use the language of feminism. The early record mixes their views with later interpretation."
},
"post-left-anarchy": {
"originYear": 1844,
"emergenceYear": 1985,
"origins": "Stirner; Situationists",
"emergence": "Essays by Bob Black and others, 1980s",
"development": "Term established in the 1990s",
"note": "The phrase dates from Black’s Anarchy after Leftism (1997). It is mainly a critique of the left carried in journals, not a programme, so most institutional values are inferred."
},
"platformism": {
"originYear": 1870,
"emergenceYear": 1926,
"origins": "Bakuninist organisational ideas",
"emergence": "Organisational Platform (1926)",
"development": "Postwar revivals; especifismo",
"note": "The 1926 Platform was a draft by Russian exiles that many leading anarchists opposed, and the general union it proposed was not realised. Later platformist groups adapted it differently."
},
"communization": {
"originYear": 1840,
"emergenceYear": 1969,
"origins": "Early Marx; left communism",
"emergence": "French ultra-left after 1968",
"development": "Théorie Communiste, Tiqqun and others",
"note": "This is a theoretical debate in journals and books with no historical society to examine, and its currents disagree on what the process would involve."
},
"autonomous-marxism": {
"originYear": 1845,
"emergenceYear": 1961,
"origins": "Marx; council communism",
"emergence": "Italian operaismo, early 1960s",
"development": "Autonomia in the 1970s; Negri",
"note": "The current moved from 1960s workerism to the looser Autonomia of the 1970s, and was disrupted by arrests from 1979. Tronti, Negri and others took different paths, so its values vary by period."
},
"council-communism": {
"originYear": 1905,
"emergenceYear": 1920,
"origins": "Russian soviets of 1905 and 1917",
"emergence": "Pannekoek and Gorter, c.1920",
"development": "Dutch–German left; post-1968 interest",
"note": "Its mass influence was short, in Germany and the Netherlands around 1919–23, and it continued mainly through small groups and writers. Little shows how councils would have governed over time."
},
"situationism": {
"originYear": 1920,
"emergenceYear": 1957,
"origins": "Dada, Surrealism, Western Marxism",
"emergence": "Situationist International (1957)",
"development": "Peak around 1968",
"note": "The Situationists rejected the “-ism” label. The group was very small, usually 10 to 20 members, changed membership often and dissolved in 1972, so it left theory and interventions but no record of governing."
},
"left-communism": {
"originYear": 1900,
"emergenceYear": 1918,
"origins": "Radical wing of the Second International",
"emergence": "Splits with Bolshevik policy, 1918–20",
"development": "Italian and Dutch–German lefts",
"note": "It was never one body: the Dutch–German and Italian lefts disagreed, especially on the party. Both became small groups after the early 1920s, and most of the movement’s mass base disappeared with the German revolution’s defeat."
},
"luxemburgism": {
"originYear": 1899,
"emergenceYear": 1919,
"origins": "Marx; debates on reform and revolution",
"emergence": "Identified as a current after Luxemburg's death (1919)",
"development": "Revived by the New Left",
"note": "The label was attached after her murder in 1919, and she never governed. Her criticisms of the Bolsheviks were written in prison in 1918 and published in 1922, and later camps have used her work selectively."
},
"de-leonism": {
"originYear": 1848,
"emergenceYear": 1890,
"origins": "Marxism",
"emergence": "De Leon's leadership of the US Socialist Labor Party, 1890s",
"development": "IWW debates from 1905; now very small",
"note": "De Leon died in 1914, and the Socialist Labor Party that carried his ideas stayed small. No industrial union government was ever set up, so how it would govern is known only from party writing."
},
"classical-marxism": {
"originYear": 1770,
"emergenceYear": 1845,
"origins": "German idealism, French socialism, British political economy",
"emergence": "Marx and Engels, 1845–48",
"development": "Spread through socialist parties from the 1870s",
"note": "Marx said little about how a communist society would be organised, and some early works were not published in his lifetime. Values for government and economy therefore depend on a few texts and on interpretation."
},
"orthodox-marxism": {
"originYear": 1848,
"emergenceYear": 1889,
"origins": "Marx and Engels",
"emergence": "Kautsky and the Second International, c.1890",
"development": "Dominant until 1914",
"note": "It was the Second International’s mainstream to 1914, but parties combined revolutionary theory with everyday reform work. The split over the First World War left rival claims to the tradition."
},
"leninism": {
"originYear": 1848,
"emergenceYear": 1902,
"origins": "Marxism; Russian revolutionary populism",
"emergence": "What Is to Be Done? (1902); Bolshevism from 1903",
"development": "State doctrine after 1917",
"note": "“Leninism” was largely codified after Lenin’s death. Historians such as Lars Lih dispute the textbook account of What Is to Be Done?, and his views shifted between 1902, 1917 and rule after 1917."
},
"trotskyism": {
"originYear": 1905,
"emergenceYear": 1924,
"origins": "Permanent revolution theory (1905–06)",
"emergence": "Left Opposition, 1923–24",
"development": "Fourth International (1938)",
"note": "Trotsky’s movement was persecuted and then split, notably in 1940 and 1953, and it has not held state power. Its many successors read the doctrine differently."
},
"posadism": {
"originYear": 1938,
"emergenceYear": 1962,
"origins": "Fourth International",
"emergence": "Posadas's split, 1962",
"development": "Small groups; later internet interest",
"note": "It was a small movement built around one leader, whose most unusual claims on nuclear war and UFOs receive more attention than its ordinary political programme. The main modern study is a single book."
},
"marxism-leninism": {
"originYear": 1902,
"emergenceYear": 1924,
"origins": "Marx and Lenin",
"emergence": "Codified under Stalin, mid-1920s onward",
"development": "Official doctrine of communist states",
"note": "It was an official state doctrine that was revised under successive Soviet leaders and in other countries, so its stated values differ by period and often from practice."
},
"stalinism": {
"originYear": 1902,
"emergenceYear": 1928,
"origins": "Bolshevism",
"emergence": "Stalin's consolidation and 'revolution from above', 1928–29",
"development": "To 1953; influence afterwards",
"note": "The label was largely used by others. The opening of Soviet archives after 1991 settled some questions, but historians still dispute the causes of the Great Terror and how far Stalinism continued Leninism."
},
"maoism": {
"originYear": 1921,
"emergenceYear": 1935,
"origins": "Marxism-Leninism; Chinese peasant movements",
"emergence": "Mao's leadership and writings, 1930s–40s",
"development": "Global influence in the 1960s",
"note": "Mao’s ideas changed from the Yan’an period to the Cultural Revolution, and movements abroad adapted them in different ways. Chinese archival access is limited."
},
"marxism-leninism-maoism": {
"originYear": 1935,
"emergenceYear": 1982,
"origins": "Maoism",
"emergence": "Formulated by Peru's Shining Path, 1980s",
"development": "Revolutionary Internationalist Movement, 1993",
"note": "It was first set out by Peru’s Shining Path in the 1980s, after Mao’s death. Its record comes largely from insurgent groups at war, and followers disagree on how it applies outside agrarian countries."
},
"hoxhaism": {
"originYear": 1941,
"emergenceYear": 1961,
"origins": "Stalinist Marxism-Leninism",
"emergence": "Albania's break with the USSR (1961) and later China (1978)",
"development": "Small parties worldwide",
"note": "It is named after a ruler of a closed state, and the term is rarely used by its own followers. Independent research inside Albania was not possible until the 1990s."
},
"juche": {
"originYear": 1930,
"emergenceYear": 1955,
"origins": "Korean anti-colonial nationalism; Marxism-Leninism",
"emergence": "Kim Il Sung's 1955 speech",
"development": "Systematised in the 1960s–70s",
"note": "North Korea’s own account of its origins is disputed, sources are tightly controlled, and scholars such as B. R. Myers argue that Juche is largely a public front for a race-based nationalism, which others contest."
},
"titoism": {
"originYear": 1941,
"emergenceYear": 1948,
"origins": "Yugoslav partisan communism",
"emergence": "Split with Stalin (1948)",
"development": "Self-management from 1950; non-alignment from 1961",
"note": "The label groups policies that changed over three decades, from early Soviet-style rule to market reforms and self-management. Practice differed between republics, and the one-party state limited open debate."
},
"guevarism": {
"originYear": 1954,
"emergenceYear": 1960,
"origins": "Marxism-Leninism; Cuban guerrilla war",
"emergence": "Guerrilla Warfare (1960)",
"development": "Latin American insurgencies, 1960s",
"note": "Guevara died in 1967, and his ideas were developed in guerrilla writing and a short period in government. His foco theory changed between 1960 and 1967, so it matters which text is used."
},
"castroism": {
"originYear": 1868,
"emergenceYear": 1959,
"origins": "Martí and Cuban nationalism",
"emergence": "Cuban Revolution; socialism declared 1961",
"development": "1960s onwards",
"note": "Castro’s stated views moved from broad nationalism to Marxism-Leninism around 1961 and policy kept shifting over decades, so no single programme represents the whole period. Cuban archives remain restricted."
},
"chavismo": {
"originYear": 1815,
"emergenceYear": 1998,
"origins": "Bolívar; Latin American left nationalism",
"emergence": "Chávez movement, 1990s; in power 1999",
"development": "2000s 'twenty-first century socialism'",
"note": "It is closely tied to one leader, changed from his first government to its later socialist phase and after his death in 2013, and scholars are sharply divided on how democratic it was."
},
"eco-socialism": {
"originYear": 1867,
"emergenceYear": 1975,
"origins": "Marx on nature; William Morris",
"emergence": "1970s environmental and socialist debates",
"development": "1990s onwards",
"note": "It is a recent and varied current, set out mainly in manifestos and theory since the 2000s. No state has applied it as a whole, so practical policy is less certain than its principles."
},
"democratic-socialism": {
"originYear": 1789,
"emergenceYear": 1848,
"origins": "Radical democracy and early socialism",
"emergence": "Chartist and 1848-era currents",
"development": "Sharply distinguished from Leninism after 1917",
"note": "The term has covered both revolutionary and reformist routes, and its boundary with social democracy is disputed and has moved over time, so parties using the name differ widely."
},
"eurocommunism": {
"originYear": 1944,
"emergenceYear": 1975,
"origins": "Gramsci; Italian communism",
"emergence": "Term in use from the mid-1970s",
"development": "Italy, Spain and France, 1970s",
"note": "It was a short phase in the 1970s, mainly in the Italian, Spanish and French parties, which did not share one doctrine and never governed as Eurocommunists at national level."
},
"market-socialism": {
"originYear": 1820,
"emergenceYear": 1929,
"origins": "Ricardian socialists and mutualists",
"emergence": "Socialist calculation debate (Lange and others), 1920s–30s",
"development": "Yugoslav and later reform models",
"note": "It is a family of economic models more than one movement. Proposals differ on ownership, planning and workplace control and say less about culture or foreign affairs."
},
"ricardian-socialism": {
"originYear": 1776,
"emergenceYear": 1820,
"origins": "Smith and Ricardo's labour theory",
"emergence": "Thompson, Hodgskin, Gray, 1820s",
"development": "Faded by mid-century",
"note": "The name was given later and the writers were not a formal school; several owed more to Adam Smith than to Ricardo. Their work is mainly economic, so other areas are thinly covered."
},
"guild-socialism": {
"originYear": 1860,
"emergenceYear": 1906,
"origins": "Ruskin and Morris",
"emergence": "Penty (1906) and Orage",
"development": "National Guilds League, 1915–20s",
"note": "It flourished briefly around the First World War and faded in the 1920s. No guild system was set up nationally, and its main writers disagreed about the role of the state."
},
"fabianism": {
"originYear": 1800,
"emergenceYear": 1884,
"origins": "British radicalism and utilitarianism",
"emergence": "Fabian Society (1884)",
"development": "Influential on Labour",
"note": "Fabians disagreed among themselves, for example on “permeating” the Liberals or building a separate party, and their views on empire and the Soviet Union changed over time."
},
"utopian-socialism": {
"originYear": 1516,
"emergenceYear": 1800,
"origins": "More; Morelly",
"emergence": "Saint-Simon, Fourier and Owen",
"development": "1820s–40s communities",
"note": "The label was popularised by Engels and groups thinkers, such as Owen, Fourier and Saint-Simon, whose plans differed greatly. Their experiments were small and often short-lived."
},
"syndicalism": {
"originYear": 1830,
"emergenceYear": 1890,
"origins": "Trade unionism and the First International",
"emergence": "French unions, 1890s",
"development": "Peak 1900–1920",
"note": "Historians use both broad and narrow definitions. It was a movement of unions with varied local doctrines, and many records concern strikes and organising more than a future society."
},
"left-wing-nationalism": {
"originYear": 1789,
"emergenceYear": 1830,
"origins": "French revolutionary patriotism",
"emergence": "Democratic-national movements, 1830s–40s",
"development": "Anti-colonial movements in the 20th century",
"note": "It is a broad description applied across very different countries and periods, with no founding text or single programme, so any one score is an average over dissimilar movements."
},
"arab-socialism": {
"originYear": 1860,
"emergenceYear": 1947,
"origins": "Arab national revival",
"emergence": "Ba'ath and related programmes, 1940s",
"development": "Egypt, Syria, Iraq, 1950s–70s",
"note": "It covers Baathist, Nasserist and other versions that disagreed with each other. Much of the record comes from ruling parties and military governments that restricted open debate."
},
"african-socialism": {
"originYear": 1945,
"emergenceYear": 1958,
"origins": "Pan-Africanism; communal traditions",
"emergence": "Independence-era leaders (Senghor, Nkrumah, Nyerere)",
"development": "1960s",
"note": "It names different programmes under leaders such as Nyerere, Nkrumah and Senghor, who disagreed on class and Marxism. Much of the record is state and party writing, and practice often differed from it."
},
"islamic-socialism": {
"originYear": 1870,
"emergenceYear": 1920,
"origins": "Islamic reformism and social justice teaching",
"emergence": "Currents in Russia and South Asia after 1917",
"development": "Pakistan, Libya, Iran, 1960s–70s",
"note": "Its early history is fragmented, and the label covers thinkers and governments from South Asia to North Africa and Iran with different views on religion and the state."
},
"christian-socialism": {
"originYear": 1650,
"emergenceYear": 1848,
"origins": "Early Christian communalism; radical sects",
"emergence": "Maurice and Kingsley in England (1848)",
"development": "Spread across Europe and North America",
"note": "It spans churches and countries from the 1840s onwards, from Maurice’s cooperative reformism to far more radical versions, so there is no single programme."
},
"liberation-theology": {
"originYear": 1891,
"emergenceYear": 1968,
"origins": "Catholic social teaching",
"emergence": "Medellín conference (1968); Gutiérrez (1971)",
"development": "Latin America, 1970s–80s",
"note": "It is first a way of doing theology, not a party programme. Its authors differ, the Vatican disputed parts of it, and it says little about some areas such as technology or foreign policy."
},
"socialist-feminism": {
"originYear": 1825,
"emergenceYear": 1970,
"origins": "Owenite feminism; Engels; Zetkin",
"emergence": "Second-wave theory, c.1970",
"development": "1970s–80s",
"note": "Socialist and Marxist feminists have disagreed on whether patriarchy and capitalism are one system or two, and no government has applied the theory as a whole."
},
"radical-feminism": {
"originYear": 1949,
"emergenceYear": 1968,
"origins": "Beauvoir and earlier feminism",
"emergence": "US groups, late 1960s",
"development": "1970s",
"note": "It grew from many small groups from the late 1960s that split over sexuality, separatism and work with the left, and it says much more about gender than about economics or foreign affairs."
},
"intersectional-feminism": {
"originYear": 1851,
"emergenceYear": 1989,
"origins": "Black feminist thought; Combahee River Collective (1977)",
"emergence": "Crenshaw coins 'intersectionality' (1989)",
"development": "2000s onwards",
"note": "Intersectionality began as a way of analysing overlapping discrimination, not a political programme, so economic and state positions are inferred and vary among those who use it."
},
"eco-feminism": {
"originYear": 1960,
"emergenceYear": 1974,
"origins": "Environmental and feminist movements",
"emergence": "d'Eaubonne coins the term (1974)",
"development": "1980s onwards",
"note": "It is an umbrella for different and sometimes incompatible positions, including debates over essentialism and spirituality."
},
"left-wing-populism": {
"originYear": 1870,
"emergenceYear": 1890,
"origins": "Narodniks; US agrarian radicalism",
"emergence": "US People's Party (1892)",
"development": "Latin America; revival after 2008",
"note": "Scholars disagree on what populism is and whether it is an ideology or a style, and left-populist parties range from social democracy to socialism."
},
"progressivism": {
"originYear": 1750,
"emergenceYear": 1890,
"origins": "Enlightenment idea of progress",
"emergence": "US and European reform era, c.1890–1920",
"development": "New Deal and later",
"note": "Many historians reject the idea of one Progressive movement. The term also means something different today than in the United States of 1890 to 1920."
},
"deep-ecology": {
"originYear": 1850,
"emergenceYear": 1973,
"origins": "Romanticism; Thoreau; Leopold",
"emergence": "Næss (1973)",
"development": "1980s environmental movement",
"note": "Its supporters share a short platform but rest it on very different philosophies and religions, and the platform leaves most economic and government questions open."
},
"degrowth": {
"originYear": 1972,
"emergenceYear": 2002,
"origins": "Limits to Growth; Gorz; Georgescu-Roegen",
"emergence": "French décroissance, early 2000s",
"development": "Academic field since 2008",
"note": "It is a young research field and movement, with debate over policy and how a transition would happen. No country has adopted it, so there is no practical record."
},
"solarpunk": {
"originYear": 1970,
"emergenceYear": 2008,
"origins": "Ecotopian fiction; appropriate technology",
"emergence": "Online essays from 2008",
"development": "2014 onwards",
"note": "It began around 2008 as fiction, art and online writing. It has no organisation, founder or record of government, so most political scores are interpretation."
},
"anti-globalization": {
"originYear": 1970,
"emergenceYear": 1994,
"origins": "Dependency theory; anti-IMF protest",
"emergence": "Zapatista rising (1994)",
"development": "Seattle (1999) and social forums",
"note": "It was a loose coalition with members from reformist to revolutionary, many of whom rejected the “anti-globalisation” label, and it had no single programme."
},
"left-libertarianism": {
"originYear": 1850,
"emergenceYear": 1970,
"origins": "Déjacque; Georgist and individualist thought",
"emergence": "Current English-language usage from the 1970s",
"development": "Steiner, Vallentyne from the 1990s",
"note": "The term has at least two main meanings, anti-authoritarian left currents and a philosophical theory of shared natural resources, which differ on markets and the state."
},
"social-democracy": {
"originYear": 1848,
"emergenceYear": 1869,
"origins": "1848 democratic socialism",
"emergence": "German Social Democratic workers' party (1869)",
"development": "Reformist turn after 1917; postwar welfare states",
"note": "The name once covered revolutionary Marxist parties and later came to mean reform within capitalism and liberal democracy, so its positions depend heavily on the period."
},
"nordic-model": {
"originYear": 1899,
"emergenceYear": 1938,
"origins": "Scandinavian labour movements",
"emergence": "Nordic class compromises, 1930s",
"development": "Postwar welfare states",
"note": "It is a description of five countries’ institutions more than a doctrine. Their arrangements differ and have been reformed, notably after the crises of the 1980s and 1990s."
},
"democratic-confederalism": {
"originYear": 1970,
"emergenceYear": 2005,
"origins": "Bookchin's municipalism",
"emergence": "Öcalan's declaration (2005)",
"development": "Rojava from 2012",
"note": "The main record is recent and from wartime northern Syria, where practice is hard to observe independently and differs from the theory in places."
},
"libertarian-municipalism": {
"originYear": 1871,
"emergenceYear": 1972,
"origins": "Paris Commune; New England town meetings",
"emergence": "Bookchin, 1970s",
"development": "1980s–90s",
"note": "It is mainly the theory of Bookchin and a few associates, with little sustained practice to compare it against."
},
"welfare-liberalism": {
"originYear": 1848,
"emergenceYear": 1880,
"origins": "J. S. Mill's later liberalism",
"emergence": "British New Liberalism, 1880s–1900s",
"development": "Beveridge and postwar welfare states",
"note": "The label overlaps with social liberalism, new liberalism and social democracy, and writers do not draw the lines in the same way."
},
"social-liberalism": {
"originYear": 1848,
"emergenceYear": 1880,
"origins": "Mill; T. H. Green",
"emergence": "New Liberalism, late 19th century",
"development": "20th-century mainstream liberalism",
"note": "It developed differently from country to country and its name is used loosely, so it is hard to separate from neighbouring kinds of liberalism."
},
"new-deal-liberalism": {
"originYear": 1890,
"emergenceYear": 1933,
"origins": "US Progressivism",
"emergence": "Roosevelt's New Deal (1933)",
"development": "To the 1960s–70s",
"note": "It changed markedly between the early New Deal and the end of the Second World War, and historians dispute how coherent it was."
},
"green-liberalism": {
"originYear": 1970,
"emergenceYear": 1980,
"origins": "Liberal and environmental thought",
"emergence": "1980s–90s",
"development": "Green-liberal parties",
"note": "It is largely a recent field of political theory, also used as a party label, and theorists disagree on whether liberalism and ecology can be reconciled."
},
"bright-green-environmentalism": {
"originYear": 1970,
"emergenceYear": 2003,
"origins": "Ecological modernisation",
"emergence": "Term coined by Alex Steffen (2003)",
"development": "2000s",
"note": "The term dates from 2003 and is a loose outlook set out mainly in online and popular writing, with little scholarship on it under that name."
},
"georgism": {
"originYear": 1776,
"emergenceYear": 1879,
"origins": "Physiocrats; Paine; Smith on land rent",
"emergence": "George, Progress and Poverty (1879)",
"development": "Mass influence 1880s–1910s",
"note": "Its core is a proposal on land and tax. George and later followers say less about culture, foreign affairs and other areas, and differ on how far the single tax should go."
},
"geolibertarianism": {
"originYear": 1879,
"emergenceYear": 1980,
"origins": "Locke; Henry George",
"emergence": "Term from the early 1980s",
"development": "Small modern current",
"note": "It is a small school with few dedicated writers, no record of government and disagreement between minimal-state and anarchist versions."
},
"left-wing-market-anarchism": {
"originYear": 1827,
"emergenceYear": 1990,
"origins": "Warren, Proudhon, Tucker",
"emergence": "Modern revival, 1990s–2000s",
"development": "Carson and others",
"note": "It is a small, recent current whose writing is mostly essays, with no large-scale practice, and its own writers find the label unsatisfactory."
},
"pirate-politics": {
"originYear": 1980,
"emergenceYear": 2006,
"origins": "Hacker ethic; free software",
"emergence": "Swedish Pirate Party (2006)",
"development": "2009–2012 electoral successes",
"note": "It is young, national parties differ, and they have moved from digital rights toward broader platforms, leaving many areas thinly covered."
},
"civic-nationalism": {
"originYear": 1750,
"emergenceYear": 1789,
"origins": "Rousseau; republicanism",
"emergence": "French and American revolutionary nationhood",
"development": "19th century onwards",
"note": "The civic and ethnic distinction is a later analytical category that many scholars dispute, and real national movements usually mix both."
},
"liberal-feminism": {
"originYear": 1673,
"emergenceYear": 1792,
"origins": "Wollstonecraft and earlier advocates",
"emergence": "Organised suffrage movement from 1848",
"development": "20th-century rights legislation",
"note": "It covers classical-liberal and egalitarian versions that disagree on freedom and the role of the state."
},
"secular-humanism": {
"originYear": 1680,
"emergenceYear": 1933,
"origins": "Enlightenment; 19th-century secularism",
"emergence": "Humanist Manifesto (1933)",
"development": "Label common from the mid-20th century",
"note": "It is a life stance more than a political programme. Humanists hold a range of economic views, so many political scores are inferred."
},
"cosmopolitanism": {
"originYear": -400,
"emergenceYear": 1750,
"origins": "Cynics and Stoics",
"emergence": "Enlightenment restatement (Kant, 1795)",
"development": "Globalisation-era theory",
"note": "It is chiefly a moral and philosophical idea with versions reaching back to ancient Greece, and they differ on whether it calls for any world institutions."
},
"liberal-internationalism": {
"originYear": 1795,
"emergenceYear": 1918,
"origins": "Kant; Cobden",
"emergence": "Wilson and the League of Nations",
"development": "UN and postwar institutions",
"note": "Some historians date it to the nineteenth century, and it has taken different forms since, so its positions depend on which version is meant."
},
"federalism-supranational": {
"originYear": 1795,
"emergenceYear": 1920,
"origins": "Kant; 19th-century European federation schemes",
"emergence": "Interwar federalist movements",
"development": "European integration after 1950",
"note": "It has been argued for by socialists, liberals and others, and the European Union only partly follows it, so there is no complete practical example."
},
"keynesianism": {
"originYear": 1900,
"emergenceYear": 1936,
"origins": "Underconsumption debates",
"emergence": "Keynes, General Theory (1936)",
"development": "Postwar consensus; revival after 2008",
"note": "It is first a theory of the economy. Its followers differ on policy and it says little about culture, religion or many other areas."
},
"communitarianism-centre-left": {
"originYear": -350,
"emergenceYear": 1980,
"origins": "Aristotle; Hegel; Tönnies",
"emergence": "1980s critiques of liberalism",
"development": "1990s Responsive Communitarianism",
"note": "Several philosophers linked with it rejected the label, and political versions differ from the academic debate."
},
"agrarianism-progressive": {
"originYear": 1700,
"emergenceYear": 1860,
"origins": "Jeffersonian and physiocratic thought",
"emergence": "Farmers' movements, later 19th century",
"development": "Interwar peasant parties",
"note": "Farmers’ movements and parties differed widely between countries and periods, and many moved between left and right."
},
"labourism": {
"originYear": 1830,
"emergenceYear": 1890,
"origins": "Chartism and trade unionism",
"emergence": "Labour representation movements",
"development": "UK Labour after 1900",
"note": "The term lacks an agreed definition and was popularised partly by critics, and it describes a habit of practice more than a written doctrine."
},
"indigenism": {
"originYear": 1550,
"emergenceYear": 1920,
"origins": "Colonial-era defences of Indigenous peoples",
"emergence": "Latin American indigenismo",
"development": "Indigenous-led movements from the 1970s",
"note": "State-led indigenismo and politics led by Indigenous peoples themselves differ considerably, and Indigenous movements are very diverse."
},
"pacifism": {
"originYear": 30,
"emergenceYear": 1660,
"origins": "Early Christian non-violence",
"emergence": "Quaker peace testimony; peace societies from 1815",
"development": "Word 'pacifism' coined c.1901",
"note": "It ranges from absolute rejection of violence to opposition to particular wars, and says little about economics or government."
},
"radical-centrism": {
"originYear": 1970,
"emergenceYear": 1990,
"origins": "Third-party and reform thought",
"emergence": "1990s",
"development": "2000s",
"note": "It is a loose, recent label with no agreed doctrine or party, and critics question how it differs from ordinary centrism."
},
"third-way": {
"originYear": 1936,
"emergenceYear": 1992,
"origins": "Earlier 'middle way' ideas",
"emergence": "New Democrats and New Labour, 1990s",
"development": "Late 1990s",
"note": "It is tied to a few governments of the 1990s and 2000s, its content was disputed at the time and the term has since fallen from use."
},
"liberal-centrism": {
"originYear": 1689,
"emergenceYear": 1815,
"origins": "Locke, Montesquieu",
"emergence": "French juste milieu and constitutional liberalism",
"development": "20th-century centre parties",
"note": "There is no agreed founding point or doctrine, and what counts as the centre moves between countries and periods."
},
"ordoliberalism": {
"originYear": 1890,
"emergenceYear": 1933,
"origins": "Classical liberalism; historical school",
"emergence": "Freiburg School, 1930s",
"development": "Postwar West Germany",
"source": [
"Article on the genesis of ordoliberalism (Springer)",
"https://link.springer.com/article/10.1007/s11127-021-00879-w"
],
"note": "Its first generation disagreed on social and moral questions, and it is often confused with wider neoliberalism."
},
"social-market-economy": {
"originYear": 1930,
"emergenceYear": 1946,
"origins": "Ordoliberalism; Christian social ethics",
"emergence": "Müller-Armack's term (1946)",
"development": "West Germany from 1949",
"note": "It was presented as an adaptable framework, not a fixed system, and later governments and parties use the term in different ways."
},
"christian-democracy": {
"originYear": 1789,
"emergenceYear": 1850,
"origins": "Catholic and Protestant responses to revolution",
"emergence": "19th-century Christian social and democratic movements",
"development": "Major governing force after 1945",
"source": [
"Encyclopedia.com: Christian Democracy",
"https://encyclopedia.com/history/encyclopedias-almanacs-transcripts-and-maps/christian-democracy"
],
"note": "Parties using the name have differed widely between countries and decades, and religious teaching, party programmes and record in government do not always match."
},
"technocracy": {
"originYear": 1800,
"emergenceYear": 1919,
"origins": "Saint-Simon",
"emergence": "Term and movement c.1919–1933",
"development": "Expert governance debates",
"note": "It is more often a way of governing or a criticism than a self-declared ideology, and says little about culture or values."
},
"evidence-based-policy": {
"originYear": 1900,
"emergenceYear": 1997,
"origins": "Social reform statistics; evidence-based medicine",
"emergence": "UK policy agenda, late 1990s",
"development": "2000s",
"note": "It is a method for making policy more than an ideology, and does not itself say what goals policy should pursue, so most scores are inferred."
},
"syncretic-centrism": {
"originYear": 1900,
"emergenceYear": 1950,
"origins": "Coalition politics",
"emergence": "Not clearly established",
"development": "Not clearly established",
"note": "It is a descriptive category rather than a historical movement, so there is no founding text or party and its scores are largely inferred."
},
"classical-liberalism": {
"originYear": 1640,
"emergenceYear": 1689,
"origins": "Natural-law and English constitutional debates",
"emergence": "Locke and Enlightenment political economy; 'liberal' as a party label from c.1810",
"development": "Dominant in the 19th century",
"note": "Calling seventeenth and eighteenth century thinkers liberals is retrospective, and they disagreed on democracy, empire and the role of the state."
},
"one-nation-conservatism": {
"originYear": 1790,
"emergenceYear": 1845,
"origins": "Burke; Tory paternalism",
"emergence": "Disraeli, Sybil (1845)",
"development": "Postwar British Conservatism",
"note": "Disraeli did not use the phrase, and later Conservatives read their own programmes back into his career."
},
"liberal-conservatism": {
"originYear": 1790,
"emergenceYear": 1818,
"origins": "Burke",
"emergence": "Post-revolutionary constitutional conservatism",
"development": "19th–20th century centre-right",
"note": "The label covers different mixes in different countries, and is often a party’s self-description more than a settled doctrine."
},
"compassionate-conservatism": {
"originYear": 1945,
"emergenceYear": 1996,
"origins": "Religious and civic conservatism",
"emergence": "US usage, 1990s",
"development": "G. W. Bush, 2000",
"note": "It was mainly associated with one American campaign and presidency, and its practice differed from its stated ideas."
},
"neoliberalism": {
"originYear": 1920,
"emergenceYear": 1947,
"origins": "Classical liberalism; Lippmann Colloquium (1938)",
"emergence": "Mont Pelerin Society (1947)",
"development": "Policy dominance from the late 1970s",
"note": "Scholars dispute its definition, the term is often used by critics, and few governments or thinkers apply it to themselves today."
},
"moderately-institutionalist-apoliticism": {
"originYear": 1945,
"emergenceYear": 1950,
"origins": "Not clearly established",
"emergence": "Not clearly established",
"development": "Not clearly established",
"note": "This does not appear to be a recognised historical ideology. The sources cover related ideas only, so its scores are not historically verified."
},
"third-positionism": {
"originYear": 1919,
"emergenceYear": 1970,
"origins": "Interwar national-revolutionary ideas",
"emergence": "Postwar neo-fascist 'third position'",
"development": "1970s–80s",
"note": "It is a small and fragmented current whose groups often disguise their aims, and the label is also applied retrospectively to interwar movements."
},
"national-bolshevism": {
"originYear": 1917,
"emergenceYear": 1919,
"origins": "German and Russian responses to 1917",
"emergence": "Hamburg group (1919); Niekisch",
"development": "Russian National Bolshevik Party (1990s)",
"note": "German, Russian émigré and post-Soviet versions differ greatly, and none held power."
},
"strasserism": {
"originYear": 1920,
"emergenceYear": 1925,
"origins": "Völkisch 'socialism'",
"emergence": "Strasser brothers within the Nazi Party",
"development": "Postwar far-right revivals",
"note": "Much of the account of a distinct Strasserist wing comes from Otto Strasser’s later writings, which historians question, and it never held power."
},
"national-syndicalism": {
"originYear": 1900,
"emergenceYear": 1910,
"origins": "Sorel; integral nationalism",
"emergence": "French and Italian circles, c.1910",
"development": "Italy, Spain, Portugal",
"note": "It took different forms in France, Italy, Spain and Portugal and was often absorbed into fascist regimes that did not carry out its programme."
},
"sorelianism": {
"originYear": 1890,
"emergenceYear": 1908,
"origins": "Marx, Proudhon, Bergson",
"emergence": "Reflections on Violence (1908)",
"development": "Influence on left and right",
"note": "Sorel changed his political allegiances several times and left no programme, and movements of both left and right have claimed his ideas."
},
"peronism": {
"originYear": 1930,
"emergenceYear": 1945,
"origins": "Argentine nationalism; social Catholicism",
"emergence": "Perón's movement, 1945",
"development": "In government from 1946",
"note": "It has included governments and factions from far left to right and free market, and historians have not agreed on what it is."
},
"distributism": {
"originYear": 1891,
"emergenceYear": 1912,
"origins": "Catholic social teaching",
"emergence": "Belloc and Chesterton, c.1912",
"development": "Distributist League (1926)",
"note": "Its founders never set out a systematic programme, and it was never tried in government."
},
"corporatism": {
"originYear": 1800,
"emergenceYear": 1880,
"origins": "Medieval guilds; Hegel",
"emergence": "Catholic and organicist theory, late 19th century",
"development": "Interwar states; postwar neo-corporatism",
"note": "The word covers both democratic bargaining and the institutions of dictatorships, whose practice often differed from their doctrine."
},
"integralism": {
"originYear": 1864,
"emergenceYear": 1900,
"origins": "Ultramontanism; Syllabus of Errors",
"emergence": "Early 20th-century Catholic integrism",
"development": "Portugal, Brazil; recent revival",
"note": "Older European movements and recent American writers use the term differently, and there are few modern examples of it in government."
},
"ba-athism": {
"originYear": 1930,
"emergenceYear": 1943,
"origins": "Arab nationalism",
"emergence": "Aflaq and Bitar; party founded 1947",
"development": "Syria and Iraq from 1963",
"note": "The Syrian and Iraqi parties split and governed very differently from the early writings, and repression limits open evidence about support for the doctrine."
},
"nasserism": {
"originYear": 1930,
"emergenceYear": 1952,
"origins": "Egyptian and Arab nationalism",
"emergence": "Nasser's regime after 1952",
"development": "1950s–60s",
"note": "It grew out of one leader’s decisions more than a written doctrine, and its meaning changed during and after his rule."
},
"gaddafism": {
"originYear": 1952,
"emergenceYear": 1973,
"origins": "Nasserism; Islam",
"emergence": "Third Universal Theory, 1970s",
"development": "Libya to 2011",
"note": "The Green Book and actual rule in Libya differed sharply, and independent research inside the country was very restricted."
},
"eurasianism": {
"originYear": 1880,
"emergenceYear": 1921,
"origins": "Slavophile thought",
"emergence": "Russian émigré Eurasianists (1921)",
"development": "Neo-Eurasianism after 1991",
"note": "The 1920s émigré school and later neo-Eurasianism differ considerably."
},
"national-anarchism": {
"originYear": 1920,
"emergenceYear": 1990,
"origins": "National-revolutionary ideas",
"emergence": "Southgate and others, 1990s",
"development": "Marginal",
"note": "It is a very small recent current, known mostly from its own websites and from critics."
},
"eco-fascism": {
"originYear": 1900,
"emergenceYear": 1980,
"origins": "Völkisch environmentalism; blood-and-soil",
"emergence": "Label and self-identification, late 20th century",
"development": "Online currents since 2010s",
"note": "Its use for interwar movements is debated, no government has described itself this way and few groups have a full programme."
},
"falangism": {
"originYear": 1920,
"emergenceYear": 1933,
"origins": "Spanish nationalism; Italian Fascism",
"emergence": "Falange founded (1933)",
"development": "Absorbed into Franco's regime from 1937",
"note": "The original Falange and the party Franco merged in 1937 differed, so it is hard to separate the doctrine from the regime."
},
"social-credit": {
"originYear": 1910,
"emergenceYear": 1920,
"origins": "Underconsumption theory",
"emergence": "Douglas, c.1918–1924",
"development": "Canada, 1930s onwards",
"note": "The economic theory and the parties using the name, which governed as conservatives in Canada, diverged widely."
},
"guild-conservatism-red-toryism": {
"originYear": 1845,
"emergenceYear": 1966,
"origins": "Tory paternalism",
"emergence": "Horowitz's 'Red Tory' (1966)",
"development": "Blond, 2009",
"note": "The paired name merges distinct traditions, and the recent British version is known mainly from one author and was little applied."
},
"blue-labour": {
"originYear": 1890,
"emergenceYear": 2009,
"origins": "Ethical socialism; guild traditions",
"emergence": "Glasman, 2009",
"development": "2010s onwards",
"note": "It is a recent and loose grouping within one party whose positions vary between its members, and it has not governed as a whole."
},
"communitarian-nationalism": {
"originYear": 1800,
"emergenceYear": 1991,
"origins": "Romantic nationalism",
"emergence": "Not clearly established",
"development": "Post-Cold War anti-globalist politics",
"note": "It is a loose descriptive category. The sources cover related ideas only, so its scores are not historically verified."
},
"producerism": {
"originYear": 1776,
"emergenceYear": 1820,
"origins": "Labour theory of property; republicanism",
"emergence": "Jacksonian-era politics",
"development": "US populist movements",
"note": "The term is largely an analyst’s label for a style of argument found on both left and right, so there is no single programme."
},
"populist-autarky": {
"originYear": 1800,
"emergenceYear": 1920,
"origins": "Fichte's closed commercial state; List",
"emergence": "Not clearly established",
"development": "Interwar autarky programmes",
"note": "It is a descriptive category rather than a named tradition. The sources cover related ideas only, so its scores are not historically verified."
},
"kemalism": {
"originYear": 1860,
"emergenceYear": 1923,
"origins": "Ottoman reformism; positivism",
"emergence": "Turkish Republic (1923)",
"development": "Six principles codified 1931–37",
"note": "Its principles were applied differently under Atatürk and by later parties, the military and courts, which all claimed his name."
},
"pancasila": {
"originYear": 1920,
"emergenceYear": 1945,
"origins": "Indonesian nationalism",
"emergence": "Sukarno's speech (1945)",
"development": "State ideology under successive regimes",
"note": "It is a set of broad state principles that Sukarno, Suharto’s New Order and later governments interpreted very differently."
},
"integral-nationalism": {
"originYear": 1870,
"emergenceYear": 1900,
"origins": "Counter-revolutionary thought",
"emergence": "Maurras and Action Française",
"development": "Interwar Europe",
"note": "It is mainly tied to Maurras and one French movement, and wider use of the label for other countries is debated."
},
"conservative-liberalism": {
"originYear": 1790,
"emergenceYear": 1815,
"origins": "Burke; moderate Enlightenment",
"emergence": "French Doctrinaires and similar currents",
"development": "19th–20th century parties",
"note": "The label is applied mostly by scholars to a range of parties, and its boundary with liberal conservatism is unclear."
},
"fiscal-conservatism": {
"originYear": 1776,
"emergenceYear": 1830,
"origins": "Smith on public debt",
"emergence": "19th-century 'sound finance'",
"development": "Modern label and politics, 20th century",
"note": "It is a position on budgets and spending more than a full ideology, and governments using it have often run deficits."
},
"thatcherism": {
"originYear": 1945,
"emergenceYear": 1975,
"origins": "Neoliberal and Conservative thought",
"emergence": "Thatcher's leadership from 1975",
"development": "1979–1990 government",
"note": "Historians disagree on how coherent it was and how far policy followed ideas, and it changed over her years in office."
},
"reaganism": {
"originYear": 1955,
"emergenceYear": 1980,
"origins": "Postwar US conservative fusionism",
"emergence": "Reagan presidency",
"development": "1980s",
"note": "Rhetoric and policy often differed, and his record has been reinterpreted by later supporters and critics."
},
"neoconservatism": {
"originYear": 1950,
"emergenceYear": 1970,
"origins": "Cold War liberalism",
"emergence": "US intellectuals, c.1970",
"development": "1990s–2000s",
"note": "Its early concerns were mainly domestic and later ones mainly foreign policy, and several people linked with it rejected the label."
},
"traditionalist-conservatism": {
"originYear": 1688,
"emergenceYear": 1790,
"origins": "Hooker; Bolingbroke",
"emergence": "Burke's Reflections (1790); 'conservative' as a term from 1818",
"development": "19th century onwards",
"source": [
"Stanford Encyclopedia of Philosophy: Conservatism",
"https://plato.stanford.edu/entries/conservatism/"
],
"note": "It is sceptical of fixed programmes and rooted in particular national traditions, so its positions vary between countries."
},
"social-conservatism": {
"originYear": 1790,
"emergenceYear": 1830,
"origins": "Religious and counter-revolutionary thought",
"emergence": "19th-century moral politics",
"development": "Modern label, late 20th century",
"note": "What counts as traditional differs between societies and periods, and it combines with very different economic views."
},
"national-conservatism": {
"originYear": 1870,
"emergenceYear": 2016,
"origins": "19th-century national conservative parties",
"emergence": "Current movement, later 2010s",
"development": "Conferences from 2019",
"note": "The name has also been used for older European parties, and the present movement is recent and still changing."
},
"paleoconservatism": {
"originYear": 1920,
"emergenceYear": 1985,
"origins": "US 'Old Right'",
"emergence": "Named in the 1980s",
"development": "Buchanan campaigns, 1990s",
"note": "It is a small American current that has had little time in government, and its boundary with later national populism is disputed."
},
"cultural-conservatism": {
"originYear": 1757,
"emergenceYear": 1800,
"origins": "Burke; Herder",
"emergence": "Romantic-era defence of national culture",
"development": "19th century onwards",
"note": "The culture to be conserved differs between countries, and the label says little about economics."
},
"right-wing-populism": {
"originYear": 1850,
"emergenceYear": 1890,
"origins": "Plebiscitary and nativist movements",
"emergence": "Late 19th century",
"development": "Major force since the 1980s",
"note": "Scholars disagree on how to define populism, and parties given this label differ widely, especially on economics."
},
"economic-nationalism": {
"originYear": 1600,
"emergenceYear": 1791,
"origins": "Mercantilism",
"emergence": "Hamilton's Report on Manufactures; List (1841)",
"development": "Tariff politics",
"note": "It is a set of ideas and policies used by governments of very different politics, so it implies no single social or constitutional programme."
},
"agrarian-conservatism": {
"originYear": 1750,
"emergenceYear": 1815,
"origins": "Landed and rural traditions",
"emergence": "19th-century agrarian interests",
"development": "Interwar rural politics",
"note": "Farm-based politics differed greatly by country and landholding, and agrarian parties were not all conservative."
},
"civic-conservatism": {
"originYear": 1790,
"emergenceYear": 1990,
"origins": "Burke; Tocqueville",
"emergence": "1990s",
"development": "2010s 'Big Society'",
"note": "It is a fairly recent British label linked mainly with David Willetts, with limited independent study and no separate government record."
},
"libertarianism-right": {
"originYear": 1689,
"emergenceYear": 1945,
"origins": "Locke; classical and individualist liberalism",
"emergence": "US mid-20th century adoption of the label",
"development": "Rothbard, Nozick; 1970s onwards",
"source": [
"Stanford Encyclopedia of Philosophy: Libertarianism",
"https://plato.stanford.edu/entries/libertarianism/"
],
"note": "It is a broad family that includes both minimal-state and stateless positions, which differ sharply."
},
"minarchism": {
"originYear": 1792,
"emergenceYear": 1971,
"origins": "Humboldt; night-watchman state",
"emergence": "Term from the 1970s",
"development": "Nozick (1974)",
"note": "It is mostly a theoretical position, as no modern state has matched the minimal state it describes."
},
"objectivism": {
"originYear": 1936,
"emergenceYear": 1957,
"origins": "Rand's early fiction",
"emergence": "Atlas Shrugged and Objectivist circle",
"development": "1960s onwards",
"note": "It is a whole philosophy set out mainly by one author, and it has no record as a governing programme."
},
"austrian-school-libertarianism": {
"originYear": 1871,
"emergenceYear": 1945,
"origins": "Menger and the Austrian School",
"emergence": "Mises and Hayek's postwar circles; Rothbard",
"development": "1970s revival",
"note": "The Austrian School of economics (1871) is older than this political current, and its economists did not all share libertarian politics."
},
"chicago-school-economics": {
"originYear": 1920,
"emergenceYear": 1946,
"origins": "Neoclassical economics",
"emergence": "Postwar Chicago department under Friedman and others",
"development": "1970s–80s",
"note": "It is a school of economics more than a political ideology, and the meaning of the label has changed over time."
},
"paleolibertarianism": {
"originYear": 1945,
"emergenceYear": 1990,
"origins": "US Old Right; Rothbard",
"emergence": "Rockwell, 1990",
"development": "1990s",
"note": "It was a short-lived American strategy of the 1990s, and its own founders’ use of the label did not last."
},
"anarcho-capitalism": {
"originYear": 1849,
"emergenceYear": 1965,
"origins": "Molinari; US individualist anarchists",
"emergence": "Rothbard, 1950s–60s",
"development": "1970s onwards",
"note": "No modern society has been organised on it, and whether it counts as anarchism is disputed."
},
"voluntaryism": {
"originYear": 1840,
"emergenceYear": 1982,
"origins": "19th-century British voluntaryists",
"emergence": "The Voluntaryist (1982)",
"development": "Small modern current",
"note": "It rests largely on Auberon Herbert and later small circles, so there is little record of it in practice."
},
"agorism": {
"originYear": 1960,
"emergenceYear": 1975,
"origins": "Rothbardian libertarianism",
"emergence": "Konkin, 1970s",
"development": "New Libertarian Manifesto (1980)",
"note": "It is a small movement whose underground methods leave little reliable record, and much of the writing comes from supporters."
},
"propertarianism": {
"originYear": 1960,
"emergenceYear": 2009,
"origins": "Rothbard",
"emergence": "Modern named current, c.2000s–2010s",
"development": "Small online movement",
"note": "The term has older, different uses and is often applied by critics or outsiders."
},
"crypto-anarchism": {
"originYear": 1976,
"emergenceYear": 1988,
"origins": "Public-key cryptography",
"emergence": "May's manifesto (1988)",
"development": "Cypherpunks; Bitcoin from 2008",
"note": "It grew from online groups since the late 1980s, many participants used pseudonyms, and their views were not uniform."
},
"constitutional-monarchism-authoritarian": {
"originYear": 1650,
"emergenceYear": 1814,
"origins": "Enlightened absolutism and mixed government",
"emergence": "Post-Napoleonic charters",
"development": "German Empire; some modern monarchies",
"note": "Monarchies that kept real royal power under a constitution differed widely, and historians debate how far parliaments limited rulers in practice."
},
"absolute-monarchism": {
"originYear": 1576,
"emergenceYear": 1660,
"origins": "Bodin",
"emergence": "Practised and theorised in 17th-century Europe",
"development": "Surviving monarchies",
"note": "Many historians question how absolute these monarchies really were, since rulers depended on elites, and surviving records mostly reflect rulers and elites."
},
"feudalism-neo-feudalism": {
"originYear": 800,
"emergenceYear": 900,
"origins": "Late Roman and Frankish institutions",
"emergence": "Medieval Europe; 'feudalism' is a later construct",
"development": "Neo-feudalism as a modern critique and proposal",
"note": "Historians dispute whether ‘feudalism’ is a coherent system, and it was not a self-declared ideology. ‘Neo-feudalism’ is a modern analogy rather than a programme."
},
"reactionaryism": {
"originYear": 1750,
"emergenceYear": 1794,
"origins": "Counter-Enlightenment",
"emergence": "Opposition to the French Revolution (Maistre)",
"development": "Restoration and later movements",
"note": "The word is often a hostile label, and what reactionaries wish to restore differs by country and period."
},
"ultra-conservatism": {
"originYear": 1790,
"emergenceYear": 1815,
"origins": "Counter-revolution",
"emergence": "French Ultra-royalists",
"development": "Recurring label",
"note": "The term is relative to what counts as mainstream conservatism at a given time, so it has no fixed programme."
},
"theocracy": {
"originYear": -1000,
"emergenceYear": 100,
"origins": "Ancient priestly rule",
"emergence": "Josephus coins the term, 1st century",
"development": "Various religious states",
"note": "It is a form of government found across very different religions, and scholars use the word loosely."
},
"christian-nationalism": {
"originYear": 1600,
"emergenceYear": 1950,
"origins": "Established churches and providential nationhood",
"emergence": "Not clearly established",
"development": "Prominent in the US since the late 20th century",
"note": "Definitions and survey measures are disputed, and historians disagree on when it becomes distinct."
},
"dominionism": {
"originYear": 1960,
"emergenceYear": 1973,
"origins": "Reformed theology; Christian Reconstructionism",
"emergence": "Rushdoony (1973)",
"development": "1980s onwards",
"note": "The label is mainly used by critics and analysts, and many people given it reject it."
},
"islamism": {
"originYear": 1870,
"emergenceYear": 1928,
"origins": "Islamic reformism",
"emergence": "Muslim Brotherhood (1928)",
"development": "Major force from the 1970s",
"note": "It covers movements from electoral parties to armed groups, across Sunni and Shia traditions."
},
"salafi-jihadism": {
"originYear": 1928,
"emergenceYear": 1980,
"origins": "Salafism; Qutb",
"emergence": "Afghan war era",
"development": "Al-Qaeda, ISIS",
"note": "Its groups are clandestine and much evidence comes from their own propaganda and security sources, and they disagree sharply among themselves."
},
"khomeinism": {
"originYear": 1900,
"emergenceYear": 1970,
"origins": "Shi'i jurisprudence",
"emergence": "Khomeini's lectures on Islamic government (1970)",
"development": "Iran after 1979",
"note": "Khomeini’s stated views changed over his life, and the term is debated as a description of the later Iranian state."
},
"hindutva": {
"originYear": 1870,
"emergenceYear": 1923,
"origins": "Hindu revivalism",
"emergence": "Savarkar (1923)",
"development": "RSS from 1925; national power from the 1990s",
"note": "Organisations and governments have interpreted it differently since Savarkar, and its history is politically contested."
},
"zionism-revisionist-religious-right": {
"originYear": 1897,
"emergenceYear": 1925,
"origins": "Zionism; religious messianism",
"emergence": "Jabotinsky's Revisionists (1925)",
"development": "Religious Zionist right after 1967",
"note": "This combines two traditions with different origins, one largely secular, so it is not a single historical movement."
},
"neo-reactionaryism-nrx": {
"originYear": 1850,
"emergenceYear": 2007,
"origins": "Carlyle; elitist theory",
"emergence": "Yarvin's blog, 2007",
"development": "2010s",
"note": "It is a recent, mainly online current with few institutions and no government record, and several writers use pen names."
},
"stratocracy": {
"originYear": -600,
"emergenceYear": 1650,
"origins": "Ancient military states",
"emergence": "Term in use from the 17th century",
"development": "Military regimes",
"note": "It is a form of government more than an ideology, and pure cases of direct army rule are hard to separate from other military regimes."
},
"authoritarian-capitalism": {
"originYear": 1800,
"emergenceYear": 1920,
"origins": "Bonapartism",
"emergence": "Not clearly established",
"development": "East Asian and Latin American regimes",
"note": "An analytical category, not a self-declared ideology. Scholars disagree on which states belong in it."
},
"pinochetism": {
"originYear": 1955,
"emergenceYear": 1973,
"origins": "Chilean conservatism; Chicago economics",
"emergence": "1973 coup",
"development": "1975 onwards",
"note": "Supporters and critics disagree about what the dictatorship stood for, and censorship and secrecy under it limited the record."
},
"illiberal-democracy": {
"originYear": 1950,
"emergenceYear": 1997,
"origins": "Plebiscitary rule",
"emergence": "Zakaria's term (1997)",
"development": "Orbán's usage from 2014",
"note": "Scholars dispute whether it is a coherent regime type, and it is used both as a criticism and by some leaders to describe themselves."
},
"identitarianism": {
"originYear": 1960,
"emergenceYear": 2002,
"origins": "French Nouvelle Droite",
"emergence": "Bloc Identitaire, early 2000s",
"development": "2010s",
"note": "It is a recent movement with loosely linked groups, so its positions differ by country and are still changing."
},
"ethnonationalism": {
"originYear": 1770,
"emergenceYear": 1848,
"origins": "Herder; Romantic nationalism",
"emergence": "19th-century ethnic national movements",
"development": "20th century",
"note": "The term is modern, and scholars disagree on how far ethnic and other forms of nationalism can be separated."
},
"ultranationalism": {
"originYear": 1800,
"emergenceYear": 1870,
"origins": "Romantic nationalism",
"emergence": "Radical nationalist leagues, late 19th century",
"development": "Interwar movements",
"note": "It is a matter of degree more than a programme, and the line between strong and extreme nationalism is disputed."
},
"irredentism": {
"originYear": 1848,
"emergenceYear": 1866,
"origins": "National unification movements",
"emergence": "Italian 'irredenta' politics, 1870s",
"development": "Recurring",
"note": "It is a territorial aim rather than a full ideology, so it says little about economic or social questions."
},
"clerical-fascism": {
"originYear": 1900,
"emergenceYear": 1922,
"origins": "Catholic reaction and nationalism",
"emergence": "Term used in 1920s Italy",
"development": "Interwar regimes and movements",
"note": "Which regimes qualify is disputed, and the term began partly as a political insult."
},
"classical-fascism": {
"originYear": 1890,
"emergenceYear": 1919,
"origins": "Integral nationalism; revolutionary syndicalism",
"emergence": "Fasci di combattimento (1919)",
"development": "Regime from 1922",
"note": "Sternhell traces the ideology to before 1914; others stress the First World War. Fascist statements often differed from what regimes did.",
"source": [
"New York Review of Books on Sternhell and fascism",
"https://www.nybooks.com/articles/1994/06/23/radicals/"
]
},
"neo-fascism": {
"originYear": 1943,
"emergenceYear": 1946,
"origins": "Interwar fascism",
"emergence": "Italian Social Movement (1946)",
"development": "Postwar parties and groups",
"note": "Legal bans and stigma lead many groups to disguise their views, so public programmes may not show what members believe."
},
"national-socialism-nazism": {
"originYear": 1870,
"emergenceYear": 1920,
"origins": "Völkisch nationalism and racial antisemitism",
"emergence": "NSDAP programme (1920)",
"development": "Regime 1933–45",
"note": "The record is very large, but historians still debate how far policy followed a fixed ideology, and the regime destroyed some records."
},
"neo-nazism": {
"originYear": 1945,
"emergenceYear": 1950,
"origins": "Nazism",
"emergence": "Postwar successor groups",
"development": "1960s onwards",
"note": "Groups are small, often banned or secretive and short-lived, so evidence about their views is uneven."
},
"esoteric-hitlerism": {
"originYear": 1900,
"emergenceYear": 1958,
"origins": "Ariosophy",
"emergence": "Savitri Devi; Serrano",
"development": "1970s onwards",
"note": "It rests on a few writers and very small circles, with no government record and little evidence of how many follow it."
},
"racial-supremacism": {
"originYear": 1500,
"emergenceYear": 1800,
"origins": "Colonial slavery and caste hierarchies",
"emergence": "Pseudo-scientific racial theory",
"development": "19th–20th centuries",
"note": "It is a belief found across many movements rather than one programme, so positions on other questions vary."
},
"accelerationism-far-right": {
"originYear": 1980,
"emergenceYear": 2015,
"origins": "Siege (collected 1992)",
"emergence": "Online neo-Nazi networks, mid-2010s",
"development": "Late 2010s",
"note": "It is a recent, clandestine network that is more a strategy than a programme, and it says little about how society should be run."
},
"true-centrism": {"originYear":2026,"emergenceYear":2026,"origins":"Not a historical movement","emergence":"Defined by this project","development":"None"},
"new-labour": {"originYear": 1983, "emergenceYear": 1994, "origins": "Labour modernisation after 1983", "emergence": "Blair becomes leader and rewrites Clause IV, 1994–95", "development": "In government 1997–2010", "note": "Differs between 1997 and after 2001. Overlaps the existing Third Way entry, which describes the wider international current.", "source": ["Manwaring, Corbyn's Labour agenda (LSE)", "https://blogs.lse.ac.uk/politicsandpolicy/corbyns-labour-agenda"]},
"corbynism": {"originYear": 1980, "emergenceYear": 2015, "origins": "The Labour left of the 1970s and 1980s", "emergence": "Corbyn elected leader, 2015", "development": "Manifestos of 2017 and 2019; declined after 2020", "note": "Scholars disagree whether it was a coherent ideology or a set of positions; labels range from social democracy to left populism.", "source": ["Ward and Kerr, Corbynism: a coherent ideology?", "https://eprints.soton.ac.uk/481910/"]},
"african-nationalism": {"originYear": 1890, "emergenceYear": 1919, "origins": "Early Pan-African thought and resistance to colonial rule", "emergence": "Pan-African Congresses and national congresses after 1919", "development": "Independence movements, 1945–1990s", "note": "A family of movements, not one programme. Overlaps the existing African Socialism entry and Pan-Africanism.", "source": ["Pan-Africanism (encyclopedia.com)", "https://www.encyclopedia.com/social-sciences/applied-and-social-sciences-magazines/pan-africanism"]},
"national-syndicalism-portugal": {"originYear": 1914, "emergenceYear": 1932, "origins": "Lusitanian Integralism", "emergence": "Movement founded, 1932", "development": "Banned 1934", "note": "Rolão Preto later turned to democratic opposition; this profile is 1932–34 only.", "source": ["National Syndicalists (Portugal)", "https://en.wikipedia.org/wiki/National_Syndicalists_(Portugal)"]},
"national-syndicalism-italy": {"originYear": 1902, "emergenceYear": 1914, "origins": "Italian revolutionary syndicalism", "emergence": "Interventionist syndicalists, 1914", "development": "Fed into Fascist unions in the 1920s", "note": "Figures such as De Ambris and Rossoni later diverged: some opposed Fascism, others served it.", "source": ["National syndicalism", "https://en.wikipedia.org/wiki/National_syndicalism"]},
"cercle-proudhon": {"originYear": 1908, "emergenceYear": 1911, "origins": "Action Française and Sorelian syndicalism", "emergence": "Founded December 1911", "development": "Review published 1912–14", "note": "Small and short-lived; members held different positions on the state and monarchy.", "source": ["Cercle Proudhon (marxists.org)", "https://www.marxists.org/history/france/cercle-proudhon/index.htm"]},
"nazi-maoism": {"originYear": 1945, "emergenceYear": 1968, "origins": "Post-war neo-fascism and Third Worldism", "emergence": "Student groups and Freda's 1969 book", "development": "Largely faded after 1973", "note": "The label covers a few small groups and was often applied by others. Some adherents were linked to political violence.", "source": ["Nazi-Maoism", "https://en.wikipedia.org/wiki/Nazi-Maoism"]},
"jacobinism": {"originYear": 1762, "emergenceYear": 1789, "origins": "Rousseau and republican thought", "emergence": "Jacobin Club formed, 1789", "development": "Dominant 1793–94; a lasting French tradition", "note": "Democratic principle and Terror practice pull the authority and democracy values in opposite directions.", "source": ["Jacobin (politics)", "https://en.wikipedia.org/wiki/Jacobin_(politics)"]},
"futurism": {"originYear": 1909, "emergenceYear": 1918, "origins": "The 1909 Futurist manifesto", "emergence": "Futurist Political Party, 1918", "development": "Absorbed into or sidelined by Fascism", "note": "An art movement first; its politics shifted as Marinetti moved in and out of alignment with Mussolini.", "source": ["Futurist Political Party", "https://en.wikipedia.org/wiki/Futurist_Political_Party"]},
"socialism-21st-century": {"originYear": 1996, "emergenceYear": 2005, "origins": "Latin American left nationalism; earlier socialist and communist movements; resistance to neoliberalism", "emergence": "Named by Dieterich from 1996; adopted by Chávez in the mid-2000s", "development": "Venezuela, Ecuador and Bolivia; weakened in the 2010s", "note": "The term was never given one agreed programme. Dieterich's theory (developed from 1996) differs from the policies of the Venezuelan, Ecuadorian and Bolivian governments, which also differed from each other, and Ellner notes the idea was expected to be defined through practice. Assessments are politically polarised, especially on democracy and executive power, and policy changed after Chávez's death in 2013 and the fall in commodity prices, so one set of scores cannot cover the whole period.", "source": ["Ellner, Distinguishing Features of Latin America’s New Left (2011)", "https://cpim.org/distinguishing-features-latin-americas-new-left/"]},
"fiumanism": {"originYear": 1915, "emergenceYear": 1919, "origins": "Interventionism and irredentism", "emergence": "Occupation of Fiume, 1919", "development": "Ended December 1920", "note": "The evidence splits in two. The Charter of Carnaro (drafted by De Ambris in March 1920, revised by D'Annunzio and proclaimed that September) is a detailed text, but the Regency was ended by Italian troops in December 1920, so it was barely applied. Rule in the city rested on an occupation and the Commander's personal authority, and participants held widely differing aims. Historians also disagree on how far it anticipated Fascism, and Reill argues that many residents' own priorities differed from D'Annunzio's.", "source": ["Italian Regency of Carnaro", "https://en.wikipedia.org/wiki/Italian_Regency_of_Carnaro"]},
"labour-zionism": {"originYear": 1862, "emergenceYear": 1903, "origins": "Moses Hess, Syrkin and Borochov", "emergence": "Second Aliyah and Poale Zion, from 1904", "development": "Dominant in Israel until 1977", "note": "Ranged from Marxist to mainly national-statist; policy shifted greatly after 1948 and again after the 1980s.", "source": ["Labor Zionism", "https://en.wikipedia.org/wiki/Labor_Zionism"]},
"war-communism": {"originYear": 1903, "emergenceYear": 1918, "origins": "Bolshevik theory and wartime state control", "emergence": "Mid-1918", "development": "Replaced by the New Economic Policy, 1921", "note": "Historians dispute how far it was an emergency improvisation or a deliberate leap to communism.", "source": ["War communism", "https://en.wikipedia.org/wiki/War_communism"]},
"postmodernism-political": {"originYear": 1870, "emergenceYear": 1979, "origins": "Nietzsche and later critics of metaphysics", "emergence": "Lyotard's The Postmodern Condition, 1979", "development": "Spread through the humanities from the 1980s", "note": "Not a political programme. Many thinkers so labelled rejected the term and disagreed on politics. Consider browse-only.", "source": ["Postmodernism (Stanford Encyclopedia)", "https://plato.stanford.edu/entries/postmodernism/"]},
"maoism-gang-of-four": {"originYear": 1956, "emergenceYear": 1966, "origins": "Mao's break with Soviet \"revisionism\"", "emergence": "Cultural Revolution, 1966", "development": "Leaders arrested 1976; upheld by small parties afterwards", "note": "Very close to the existing Maoism entry. Which decisions were Mao's and which the Gang's remains unclear.", "source": ["Gang of Four", "https://en.wikipedia.org/wiki/Gang_of_Four"]},
"dengism": {"originYear": 1962, "emergenceYear": 1978, "origins": "Pragmatist currents in the Chinese party", "emergence": "Reform and opening, December 1978", "development": "Shaped policy into the 2000s", "note": "Early reform and the post-1992 phase differ in how far markets went.", "source": ["Miller, What would Deng do? (Hoover)", "https://www.hoover.org/sites/default/files/research/docs/clm52am.pdf"]},
"xi-jinping-thought": {"originYear": 1978, "emergenceYear": 2017, "origins": "Marxism-Leninism, Mao and reform-era doctrine", "emergence": "Written into the Party constitution, 2017", "development": "Ongoing", "note": "Official doctrine and practice differ, and it is still changing.", "source": ["Miller, What would Deng do? (Hoover)", "https://www.hoover.org/sites/default/files/research/docs/clm52am.pdf"]},
"national-bolshevism-other-russia": {"originYear": 1993, "emergenceYear": 2010, "origins": "National Bolshevik Party", "emergence": "Founded 2010", "development": "Opposition and later support for expansion", "note": "Positions moved toward support for state foreign policy after 2014.", "source": ["Counter Extremism Project, The Other Russia", "https://www.counterextremism.com/blog/violence-oriented-right-wing-extremist-actors-russia-other-russia-e-v-limonov-part-1"]},
"national-bolshevik-front": {"originYear": 1993, "emergenceYear": 2006, "origins": "National Bolshevik Party and Eurasianism", "emergence": "Split, August 2006", "development": "Marginal afterwards", "note": "Very little reliable material; most values are inferred from its stated alignment.", "source": ["National Bolshevik Front", "https://en.wikipedia.org/wiki/National_Bolshevik_Front"]},
"fourth-political-theory": {"originYear": 1920, "emergenceYear": 2009, "origins": "Traditionalism, the Conservative Revolution and Eurasianism", "emergence": "Book published 2009", "development": "Influential on parts of the international radical right", "note": "A philosophical sketch more than a programme; characterised in scholarship as radical conservatism. Overlaps Eurasianism.", "source": ["The Fourth Political Theory", "https://en.wikipedia.org/wiki/The_Fourth_Political_Theory"]},
"united-russia": {"originYear": 1999, "emergenceYear": 2001, "origins": "Unity and Fatherland–All Russia blocs", "emergence": "Formed 2001", "development": "Dominant party since 2003", "note": "Its ideology is deliberately broad and follows government policy. These values rest largely on policy in office.", "source": ["United Russia", "https://en.wikipedia.org/wiki/United_Russia"]},
"vhemt": {"originYear": 1970, "emergenceYear": 1991, "origins": "1970s environmentalism and population concern", "emergence": "Les Knight begins publishing as VHEMT, 1991", "development": "A loose network, mainly online", "note": "Economics, nation, foreign policy, territory and governance are inferred and near the middle or low confidence.", "source": ["Voluntary Human Extinction Movement", "https://en.wikipedia.org/wiki/Voluntary_Human_Extinction_Movement"]},
"tatenokaism": {"originYear": 1945, "emergenceYear": 1968, "origins": "Pre-war emperor-centred nationalism", "emergence": "Shield Society founded 1968", "development": "Ended with Mishima's death, 1970", "note": "Mainly cultural and aesthetic; he said little on economics. Political Change mixes restoration with violent means.", "source": ["Tatenokai", "https://en.wikipedia.org/wiki/Tatenokai"]},
"bonapartism": {"originYear": 1799, "emergenceYear": 1799, "origins": "Revolutionary state and military leadership", "emergence": "Consulate, 1799", "development": "Second Empire 1852–70; a later French tradition", "note": "Differs between the First and Second Empires. Later Marxist and journalistic uses of the term are not covered.", "source": ["Bonapartisme (Encyclopaedia Universalis, French)", "https://www.universalis.fr/encyclopedie/bonapartisme/"]},
"khmer-socialism": {"originYear": 1951, "emergenceYear": 1975, "origins": "Cambodian communism and Paris student circles", "emergence": "In power April 1975", "development": "Overthrown 1979; insurgency into the 1990s", "note": "Claimed classlessness while ranking \"base\" above \"new\" people. Its agrarian nationalism does not fit a simple progress scale.", "source": ["USHMM, Forced labor and collectivization", "https://www.ushmm.org/genocide-prevention/countries/cambodia/forced-labor-and-collectivization"]},
"byronism": {"originYear": 1789, "emergenceYear": 1812, "origins": "Whig and radical politics of the French Revolution era", "emergence": "Byron's Lords speeches, 1812", "development": "Inspired European liberal nationalists", "note": "A literary attitude as much as a politics; \"Byronism\" usually names a cultural style. Consider browse-only.", "source": ["Stanford Arcade, Byron's preposterous liberalism", "https://shc.stanford.edu/arcade/publications/occasion/liberalism-literature-and-emotions-long-nineteenth-century/lord-byrons"]},
"new-imperialism": {"originYear": 1850, "emergenceYear": 1880, "origins": "Older colonial empires, liberal \"civilising\" doctrines and great-power rivalry", "emergence": "Rapid partition of Africa and expansion in Asia from about 1880", "development": "Championed by figures such as Ferry and Chamberlain; challenged after 1918", "note": "A family of justifications for empire rather than one programme; liberal, conservative and republican versions differed.", "source": ["New Imperialism (overview)", "https://www.wikipedia.com/wiki/Neo-imperial"]},
"social-darwinism": {"originYear": 1859, "emergenceYear": 1877, "origins": "Malthus, Spencer's evolutionism and Darwin's biology", "emergence": "Applied to social and political argument from the late 1870s", "development": "Fed into eugenics, imperial and racial thought", "note": "A label mostly applied by critics; Spencer and Darwin did not use it of themselves.", "source": ["Social Darwinism (EBSCO Research Starters)", "https://ebsco.com/research-starters/social-sciences-and-humanities/social-darwinism"]},
"militarism": {"originYear": 1700, "emergenceYear": 1871, "origins": "Prussian military tradition and nineteenth-century mass armies", "emergence": "Armed nation-states after the wars of 1866–71", "development": "Naval and army leagues before 1914; influential into the Second World War", "note": "An attitude and political order more than a doctrine; it took different forms in Germany, Japan and elsewhere.", "source": ["bpb, Autoritärer Staat und Demokratisierung 1890-1914", "https://www.bpb.de/izpb/224753/autoritaerer-staat-und-demokratisierung-18901914"]},
"political-antisemitism": {"originYear": 1870, "emergenceYear": 1879, "origins": "Religious anti-Judaism recast through nationalism and race theory", "emergence": "The word and the first antisemitic parties, Germany, 1879", "development": "Parties and leagues in Germany, Austria and France; later central to Nazism", "note": "A historically significant exclusionary movement, described here to document it.", "source": ["USHMM, Antisemitism in History: Racial Antisemitism", "https://encyclopedia.ushmm.org/content/en/article/antisemitism-in-history-racial-antisemitism-18751945"]},
"pan-germanism": {"originYear": 1813, "emergenceYear": 1891, "origins": "German romantic nationalism", "emergence": "Pan-German League founded 1891", "development": "Radical war aims in 1914–18; absorbed into Nazi foreign policy", "note": "Earlier nineteenth-century unification ideas were broader and often liberal.", "source": ["1914-1918 Online, Pan-German League", "https://encyclopedia.1914-1918-online.net/article/pan-german-league/"]},
"pan-slavism": {"originYear": 1800, "emergenceYear": 1848, "origins": "Romantic cultural nationalism among Slavs of the Habsburg lands", "emergence": "Prague Slav Congress, 1848", "development": "Russian-led version influential in the 1870s Balkan crises; Neo-Slavism after 1900", "note": "Austro-Slav, federal and Russian imperial strands disagreed sharply.", "source": ["Encyclopedia of Romantic Nationalism in Europe, Pan-Slavism", "https://ernie.uva.nl/viewer.p/21/56/object/122-159682"]},
"pan-islamism": {"originYear": 1850, "emergenceYear": 1876, "origins": "Muslim reform movements responding to European expansion", "emergence": "Al-Afghani's campaigns and Ottoman state policy from the late 1870s", "development": "Caliphate movement after 1914; later intergovernmental forms", "note": "Not the same as twentieth-century Islamism, which seeks an Islamic state and order.", "source": ["encyclopedia.com, Pan-Islamism", "https://www.encyclopedia.com/history/dictionaries-thesauruses-pictures-and-press-releases/pan-islamism"]},
"pan-asianism": {"originYear": 1850, "emergenceYear": 1880, "origins": "Responses to Western imperialism in Japan, China and India", "emergence": "Japanese societies and writers from the 1880s; Okakura's writings of 1903", "development": "Turned into justification for Japanese empire in the 1930s and 1940s", "note": "Anti-colonial and Japanese-expansionist strands must be distinguished.", "source": ["Pan-Asianism (overview)", "https://en.wikipedia.org/wiki/Pan-Asianism"]},
"pan-africanism": {"originYear": 1776, "emergenceYear": 1900, "origins": "Black Atlantic anti-slavery and emigration thought", "emergence": "First Pan-African Conference, London, 1900", "development": "Congresses 1919–45; independence movements and continental organisations", "note": "Distinct from, though linked with, particular African nationalisms.", "source": ["encyclopedia.com, Pan-Africanism", "https://www.encyclopedia.com/social-sciences/applied-and-social-sciences-magazines/pan-africanism"]},
"revisionist-marxism": {"originYear": 1872, "emergenceYear": 1899, "origins": "Marxism and the practical reformism of the German labour movement", "emergence": "Bernstein's articles of 1896–98 and book of 1899", "development": "Condemned by the SPD in 1903 but widely practised; merged into later social democracy", "note": "Distinct from the broader social democracy entry, which spans many periods.", "source": ["encyclopedia.com, Eduard Bernstein", "https://www.encyclopedia.com/history/encyclopedias-almanacs-transcripts-and-maps/eduard-bernstein"]},
"narodism": {"originYear": 1850, "emergenceYear": 1870, "origins": "Herzen's peasant socialism", "emergence": "\"Going to the People\", 1874; People's Will, 1879", "development": "Revived in the Socialist Revolutionary Party after 1901", "note": "Not to be confused with modern \"populism\".", "source": ["encyclopedia.com, Populists (narodnichestvo)", "https://www.encyclopedia.com/history/encyclopedias-almanacs-transcripts-and-maps/populists"]},
"political-zionism": {"originYear": 1862, "emergenceYear": 1896, "origins": "Proto-Zionist writers and responses to European antisemitism", "emergence": "Herzl, The Jewish State, 1896; First Zionist Congress, 1897", "development": "Led to Labour, Revisionist and religious currents, which have their own entries", "note": "Cultural and labour Zionism differed from Herzl's approach.", "source": ["Herzl, The Jewish State (Internet Modern History Sourcebook)", "https://sourcebooks.web.fordham.edu/mod/1896herzl.asp"]},
"political-positivism": {"originYear": 1822, "emergenceYear": 1870, "origins": "Saint-Simon and Auguste Comte", "emergence": "Influence on republican and reforming elites from the 1870s", "development": "Brazil's Republic of 1889; Mexico's \"científicos\" under Díaz", "note": "Practice differed by country and drew on Spencer as well as Comte.", "source": ["Scientific politics (overview)", "https://en.wikipedia.com/wiki/Scientific_politics"]},
"christian-anarchism": {"originYear": 1840, "emergenceYear": 1894, "origins": "Radical Christian non-resistance and abolitionism", "emergence": "Tolstoy, The Kingdom of God Is Within You, 1894", "development": "Tolstoyan communities; later Catholic Worker and peace movements", "note": "Christian anarchists disagree about institutions and property.", "source": ["The Kingdom of God Is Within You (overview)", "https://en.wikipedia.org/wiki/The_Kingdom_of_God_Is_Within_You"]},
"spartacism": {"originYear": 1914, "emergenceYear": 1916, "origins": "Anti-war left of German Social Democracy", "emergence": "Spartacus Group, 1916; League, November 1918", "development": "Merged into the new Communist Party at the turn of 1918–19", "note": "It existed as an organisation for only a few years, mostly under war censorship and in a revolution, and its leaders were murdered in January 1919 before it could govern. It is close to Luxemburgism, which is a later label covering her wider thought. Later groups calling themselves Spartacist are a different, Trotskyist, current.", "source": ["Luxemburg, What Does the Spartacus League Want? (1918)", "https://www.marxists.org/archive/luxemburg/1918/12/14.htm"]},
"impossibilism-spgb": {"originYear": 1900, "emergenceYear": 1904, "origins": "The impossibilist revolt inside the Social Democratic Federation", "emergence": "Founded 12 June 1904", "development": "Still active as a small party", "note": "The party has stayed very small and has never held office, so its positions come from its principles and publications. ‘Impossibilism’ began as an insult and also covers other groups, so this entry follows the SPGB.", "source": ["Object and Declaration of Principles, account on libcom", "https://libcom.org/book/export/html/64578"]},
"bordigism": {"originYear": 1912, "emergenceYear": 1921, "origins": "The left of the Italian Socialist Party", "emergence": "Leadership of the Communist Party of Italy, 1921", "development": "Continued in exile and in small international parties after 1943", "note": "The current held leadership only briefly in the early 1920s, then survived under fascism, in exile and in small groups that split. Bordiga’s post-war writing was often unsigned, and groups disagree about what belongs to the tradition.", "source": ["Bordigism, libcom", "https://libcom.org/article/bordigism"]},
"johnson-forest-tendency": {"originYear": 1940, "emergenceYear": 1941, "origins": "The American Trotskyist movement and its split over the nature of the USSR", "emergence": "A tendency inside the Workers Party and Socialist Workers Party from the 1940s", "development": "Left Trotskyism around 1951, then divided in 1955 and 1962", "note": "It was a small faction that changed organisations and then split, and its leaders later disputed each other’s account of its history. Its views on several questions kept developing after the split.", "source": ["James and Dunayevskaya, State Capitalism and World Revolution (1950)", "https://www.marxists.org/archive/james-clr/works/1950/08/state-capitalism.htm"]},
"cliffite-state-capitalism": {"originYear": 1947, "emergenceYear": 1950, "origins": "Debates in the Fourth International over the Soviet bloc", "emergence": "Socialist Review Group, founded around 1950", "development": "Became the International Socialists and, in 1977, the Socialist Workers Party", "note": "The theory of state capitalism is older than Cliff and was also held in other forms by rivals. His followers are now divided among several parties, whose practice differs, and none has held power.", "source": ["Cliff, Trotskyism after Trotsky, chapter on state capitalism (1999)", "https://www.marxists.org/archive/cliff/works/1999/trotism/ch02.htm"]},
"mao-spontex": {"originYear": 1966, "emergenceYear": 1968, "origins": "French Maoism, the Cultural Revolution and the May 1968 events", "emergence": "Gauche prolétarienne formed in 1968", "development": "Faded after the Gauche prolétarienne dissolved in the early 1970s", "note": "The name began as a mocking nickname, taken from a brand of sponge. The movement lasted only a few years, acted more than it theorised, and former members later moved in very different directions.", "source": ["Mao-spontex, Wikipedia", "https://en.wikipedia.org/wiki/Mao-spontex"]},
"operaismo": {"originYear": 1950, "emergenceYear": 1961, "origins": "The Italian anti-Stalinist left of the 1950s", "emergence": "Quaderni Rossi, from 1961", "development": "Led into Potere Operaio and autonomist politics, and split over the official left", "note": "Its writers disagreed and changed position, some returning to the Communist Party. It overlaps with the later autonomist movement, and it was mainly a way of analysing class struggle, not a plan for government.", "source": ["Wright, Storming Heaven: Class Composition and Struggle in Italian Autonomist Marxism", "https://www.plutobooks.com/9780745399904/storming-heaven"]},
"cybernetic-socialism": {"originYear": 1948, "emergenceYear": 1971, "origins": "Cybernetics and socialist debates over planning", "emergence": "Project Cybersyn in Allende’s Chile, from 1971", "development": "Ended in Chile by the 1973 coup, with renewed interest since", "note": "It is a family of proposals more than one ideology. Cybersyn, the best-known case, was never completed and ran for a short time, so scores lean heavily on its aims.", "source": ["Medina, Designing freedom, regulating a nation, Journal of Latin American Studies (2006)", "https://www.cambridge.org/core/services/aop-cambridge-core/content/view/4CF75E30D22554152A5EFDC9740E3440/S0022216X06001179a.pdf/designing_freedom_regulating_a_nation_socialist_cybernetics_in_allendes_chile.pdf"]},
"smenovekhovstvo": {"originYear": 1920, "emergenceYear": 1921, "origins": "Defeat of the Whites, the New Economic Policy and Russian state patriotism", "emergence": "The collection Smena Vekh, Prague, 1921", "development": "Lost its role by the later 1920s, and Ustrialov was executed in 1937", "note": "It was a loose group of émigrés with differing motives, encouraged for its own ends by Soviet authorities. It was a case for accepting a government more than a full programme, so economic and social scores are inferred.", "source": ["Smenovekhovtsy, Wikipedia", "https://en.wikipedia.org/wiki/Smenovekhovtsy"]},
"russian-cosmism": {"originYear": 1870, "emergenceYear": 1906, "origins": "Orthodox religious thought, science and Fedorov’s Common Task", "emergence": "Fedorov’s writings, published after his death in 1903", "development": "Suppressed in the Soviet period and rediscovered later", "note": "‘Cosmism’ is a later label for thinkers who ranged from Orthodox mystics to scientists and disagreed on politics. It is mainly a philosophy, so most political scores are uncertain.", "source": ["Young, The Russian Cosmists (Oxford University Press, 2012), catalogue entry", "https://wellcomecollection.org/works/wr2afrw5"]},
"landian-accelerationism": {"originYear": 1992, "emergenceYear": 1994, "origins": "Continental philosophy and cyberculture at Warwick in the 1990s", "emergence": "Land and the Cybernetic Culture Research Unit", "development": "Later tied by Land to neo-reaction", "note": "Land’s writing is deliberately unconventional and his positions shifted over time. It is a theory of where history is going more than a programme, and it differs from both left accelerationism and violent far-right ‘accelerationism’.", "source": ["What is Nick Land’s philosophy of accelerationism really?, Aeon", "https://aeon.co/essays/what-is-nick-lands-philosophy-of-accelerationism-really"]},
"neo-cameralism": {"originYear": 2007, "emergenceYear": 2007, "origins": "Prussian cameralism, corporate governance and online libertarian circles", "emergence": "Moldbug’s blog Unqualified Reservations, from 2007", "development": "A strand within neo-reaction", "note": "It exists only as a proposal, mostly in blog writing, and has never been tried. Its author’s later views have moved, and scholarly sources are limited. It is narrower than neo-reaction as a whole.", "source": ["Neocameralism, Wikiversity", "https://en.wikiversity.org/wiki/Neocameralism"]},
"extropianism": {"originYear": 1988, "emergenceYear": 1988, "origins": "Humanism, futurism and libertarian thought", "emergence": "More’s principles and the Extropy journal, from 1988", "development": "Fed into the wider transhumanist movement", "note": "Its principles were revised several times and deliberately set no particular policies. Early libertarian leanings softened later, so economic and government scores depend on the period chosen.", "source": ["More, The Extropian Principles, version 2.5, copy hosted at MIT", "https://web.mit.edu/people/jpbonsen/extropianism.html"]},
"anarcho-distributism": {"originYear": 1891, "emergenceYear": 1933, "origins": "Catholic social teaching, distributism and Kropotkin", "emergence": "The Catholic Worker, from 1933", "development": "Continues in Catholic Worker houses and farms", "note": "The name is applied mainly by later writers, and the Catholic Worker also called its outlook personalism. It overlaps with distributism and Christian anarchism, and communities differ widely.", "source": ["Evans, Maurin, Day, the Catholic Worker Group, and Anarcho-Distributism", "https://theanarchistlibrary.org/library/nicholas-evans-maurin-day-the-catholic-worker-group-and-anarcho-distributism"]},
"personarchy": {"originYear": 1860, "emergenceYear": 2005, "origins": "De Puydt’s panarchy of 1860 and voluntaryist thought", "emergence": "De Bellis’s statements of principles, early 2000s", "development": "Remains a very small current", "note": "Almost all the material comes from one author and his websites, with no independent study found and no organised movement. Panarchy allows many economic systems, so economic scores are close to neutral by design.", "source": ["De Bellis, Panarchy, Polyarchy, Personarchy (2005)", "https://polyarchy.org/personarchy.html"]},
"post-civilisation": {"originYear": 2000, "emergenceYear": 2008, "origins": "Green anarchism and criticism of primitivism", "emergence": "The Post-Civ! zine from Strangers in a Tangled Wilderness", "development": "A small current within anti-civilisation writing", "note": "It rests on a few zines and essays, with little independent study and no organisation. Writers disagree on what counts as civilisation and how much technology to keep.", "source": ["Usul of the Blackfoot, Post-Civ! A Deeper Exploration (2008)", "https://theanarchistlibrary.org/library/usul-of-the-blackfoot-post-civ-a-deeper-exploration"]},
"ingsoc": {"originYear": 1949, "emergenceYear": 1949, "origins": "Orwell’s response to Stalinism, fascism and wartime politics", "emergence": "George Orwell, Nineteen Eighty-Four (1949)", "development": "Widely used as a warning about totalitarian rule", "note": "A fictional doctrine from George Orwell’s 1949 novel. There is no real movement or primary source, and the novel’s account comes partly from a book whose reliability the story itself puts in doubt. Scores are a reading of the fiction, for browsing and comparison only.", "source": ["The Theory and Practice of Oligarchical Collectivism, Wikipedia", "https://en.wikipedia.org/wiki/The_Theory_and_Practice_of_Oligarchical_Collectivism"]},
"neo-bolshevism-1984": {"originYear": 1949, "emergenceYear": 1949, "origins": "Part of the novel’s imagined world of three superstates", "emergence": "George Orwell, Nineteen Eighty-Four (1949)", "development": "Known only through brief passages in the novel", "note": "A fictional doctrine from George Orwell’s 1949 novel. There is no real movement or primary source, and the novel’s account comes partly from a book whose reliability the story itself puts in doubt. Scores are a reading of the fiction, for browsing and comparison only. The novel says very little about this one and presents all three doctrines as the same in practice, so its scores match Ingsoc’s.", "source": ["Political geography of Nineteen Eighty-Four, Wikipedia", "https://en.wikipedia.org/wiki/Political_geography_of_Nineteen_Eighty-Four"]},
"death-worship-1984": {"originYear": 1949, "emergenceYear": 1949, "origins": "Part of the novel’s imagined world of three superstates", "emergence": "George Orwell, Nineteen Eighty-Four (1949)", "development": "Known only through brief passages in the novel", "note": "A fictional doctrine from George Orwell’s 1949 novel. There is no real movement or primary source, and the novel’s account comes partly from a book whose reliability the story itself puts in doubt. Scores are a reading of the fiction, for browsing and comparison only. The novel says very little about this one and presents all three doctrines as the same in practice, so its scores match Ingsoc’s.", "source": ["Political geography of Nineteen Eighty-Four, Wikipedia", "https://en.wikipedia.org/wiki/Political_geography_of_Nineteen_Eighty-Four"]},
"communist-futurism": {"originYear": 1912, "emergenceYear": 1919, "origins": "Russian Futurism and the 1917 revolution", "emergence": "Komfut in 1919, then LEF from 1923", "development": "Declined as Soviet cultural policy tightened in the late 1920s", "note": "It was mainly an artistic movement, so positions on economics, government and foreign policy are largely inferred from its support for the Bolsheviks. Members disagreed and their relations with the party were often strained.", "source": ["Komfut, Wikipedia", "https://en.wikipedia.org/wiki/Komfut"]},
"apollonism": {"originYear": 2017, "emergenceYear": 2020, "origins": "The alt-right, the European New Right and writing on myth by Mark Brahmin", "emergence": "Promoted by Spencer and Brahmin in the 2020s", "development": "A small, mainly online circle", "note": "It is recent, small and still changing. It is chiefly a theory of myth and religion with no set programme, so economic, environmental and several government scores are inferred or neutral.", "source": ["Burley, Varieties of White Nationalism, Spectre (2025), a critique", "https://spectrejournal.com/varieties-of-white-nationalism/"]},
"america-first-fuentes": {"originYear": 2017, "emergenceYear": 2019, "origins": "The alt-right and earlier uses of the America First slogan", "emergence": "Fuentes’ show from 2017 and the Groyper campaigns of 2019", "development": "Seeking influence inside the Republican Party", "note": "It is built around one broadcaster whose statements are often ironic or shifting, and it has no settled programme. The sources found say little about economics or the environment.", "source": ["ADL, Nicholas J. Fuentes, backgrounder, a critique", "https://www.adl.org/resources/backgrounder/nicholas-j-fuentes"]}
};
