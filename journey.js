(() => {
    const template = document.getElementById('journey-detail-template');
    const cards = Array.from(document.querySelectorAll('.journey-card'));

    const sections = Object.fromEntries(CV_DATA.sections.map(({ key, items }) => [key, items]));
    const [, , dallara, tutor] = sections.experience;
    const [master, erasmus, bachelor] = sections.education;
    const [dalmonte, aicsform, idem, presa, agri, nowhere, uniboReact, elaria, discover] = sections.freelance;
    const link = (url, it, en) => [{ url, label: { it, en } }];
    const website = url => link(url, 'Visita il sito', 'Visit the website');
    const entries = {
        triennale: { item: bachelor },
        magistrale: { item: master },
        erasmus: { item: erasmus },
        tutor: { item: tutor },
        'paper-lora': {
            item: {
                title: 'A LoRa-mesh based system for marine Social IoT',
                company: 'IEEE CCNC · Tommaso Patriti, Silvia Mirri, Roberto Girau',
                date: '2023',
                description: {
                    it: 'Il paper presenta una rete LoRa mesh per scambiare dati tra imbarcazioni, boe e stazioni costiere. Nelle prove preliminari, ogni nodo ha comunicato entro un raggio di circa 5 km.',
                    en: 'The paper presents a LoRa mesh network for sharing data between boats, buoys and coastal stations. In preliminary tests, each node communicated within a radius of about 5 km.'
                }
            },
            links: [
                ...link('https://cris.unibo.it/handle/11585/942500', 'Leggi il paper su IRIS', 'Read the paper on IRIS'),
                ...link('https://doi.org/10.1109/CCNC51644.2023.10060829', 'Scheda IEEE', 'IEEE record')
            ]
        },
        dallara: { item: dallara, links: link('https://amslaurea.unibo.it/id/eprint/34457/', 'Leggi la tesi sulle simulazioni', 'Read the thesis on simulations') },
        'project-discover': { item: discover, links: link('https://www.unibo.it/it/ricerca/progetti-e-iniziative/pr-fesr-emilia-romagna-2021-2027/1223/20430/20607', 'Il progetto su UniBo', 'The project at UniBo') },
        'project-elaria': {
            item: elaria,
            links: website('https://elaria.it/'),
            description: {
                it: 'Ho seguito l’infrastruttura e i rilasci del gestionale, dall’autenticazione con Keycloak al monitoraggio. Il lavoro prosegue con manutenzione e aggiornamenti.',
                en: 'I worked on the platform’s infrastructure and releases, from Keycloak authentication to monitoring. My work continues with maintenance and updates.'
            }
        },
        'project-unibo-react': { item: uniboReact },
        'project-nowhere': { item: nowhere, links: website('https://www.nowhere.it/') },
        'project-agrimercati': { item: agri, links: website('https://agrimercati.it/') },
        'project-dalmonte': { item: dalmonte },
        'project-aicsform': { item: aicsform, links: website('https://aicsform.it/') },
        'project-idem': { item: idem, links: website('https://idem-tech.it/') },
        'project-presa-b-piu': { item: presa, links: website('https://presabpiu.it/') }
    };
    function localized(element, value) {
        if (typeof value === 'string') {
            element.textContent = value;
            return;
        }

        element.dataset.it = value.it;
        element.dataset.en = value.en;
        element.textContent = document.documentElement.lang === 'en' ? value.en : value.it;
    }

    function setList(panel, selector, values, render) {
        const list = panel.querySelector(selector);
        for (const value of values) {
            const item = document.createElement('li');
            render(item, value);
            list.append(item);
        }
    }

    function renderDetail(card) {
        const { item, links = item.links ?? [], description = item.description } = entries[card.id];
        const panel = template.content.cloneNode(true);

        localized(panel.querySelector('.journey-detail-period'), item.date);
        localized(panel.querySelector('.journey-detail-title'), item.title);
        localized(panel.querySelector('.journey-detail-org'), item.company ?? item.client);
        localized(panel.querySelector('.journey-detail-description'), description);

        setList(panel, '.journey-detail-tech', item.tech ?? [], localized);
        setList(panel, '.journey-detail-links', links, (li, { url, label }) => {
            const anchor = document.createElement('a');
            anchor.href = url;
            localized(anchor, label);
            li.append(anchor);
        });

        card.append(panel);
    }

    cards.forEach(renderDetail);

    function openLinkedProject(hash) {
        const card = cards.find(element => '#' + element.id === hash);
        if (card) card.open = true;
    }
    document.querySelectorAll('.stack-cases a').forEach(anchor => {
        anchor.addEventListener('click', () => openLinkedProject(anchor.hash));
    });
    window.addEventListener('hashchange', () => openLinkedProject(location.hash));
    openLinkedProject(location.hash);
})();
