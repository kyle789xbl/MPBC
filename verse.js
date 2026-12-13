/* Verse of the Day: one hand-picked verse per day, the same for everyone.
   Shared by the home page and VerseOfTheDay.html so both always agree. */
var dailyVerses = [
    ['Psalms',23,'1'],['Psalms',46,'1'],['Psalms',46,'10'],['Psalms',27,'1'],['Psalms',34,'8'],['Psalms',37,'4'],
    ['Psalms',55,'22'],['Psalms',91,'1-2'],['Psalms',118,'24'],['Psalms',119,'105'],['Psalms',121,'1-2'],['Psalms',139,'14'],
    ['Psalms',145,'18'],['Psalms',30,'5'],['Proverbs',3,'5-6'],['Proverbs',16,'3'],['Isaiah',26,'3'],['Isaiah',40,'31'],
    ['Isaiah',41,'10'],['Isaiah',43,'2'],['Jeremiah',29,'11'],['Lamentations',3,'22-23'],['Joshua',1,'9'],['Deuteronomy',31,'8'],
    ['Numbers',6,'24-26'],['Zephaniah',3,'17'],['Micah',6,'8'],['Nahum',1,'7'],['Matthew',5,'14'],['Matthew',5,'16'],
    ['Matthew',6,'33'],['Matthew',6,'34'],['Matthew',11,'28'],['Matthew',28,'20'],['Mark',10,'27'],['Luke',1,'37'],
    ['John',1,'5'],['John',3,'16'],['John',8,'12'],['John',10,'10'],['John',11,'25'],['John',14,'6'],['John',14,'27'],
    ['John',15,'5'],['John',16,'33'],['Romans',5,'8'],['Romans',8,'28'],['Romans',8,'38-39'],['Romans',12,'12'],
    ['Romans',15,'13'],['1 Corinthians',13,'13'],['2 Corinthians',5,'17'],['2 Corinthians',12,'9'],['Galatians',5,'22-23'],
    ['Ephesians',2,'8'],['Ephesians',3,'20'],['Philippians',4,'6-7'],['Philippians',4,'13'],['Philippians',4,'19'],
    ['Colossians',3,'23'],['2 Timothy',1,'7'],['Hebrews',11,'1'],['Hebrews',13,'8'],['James',1,'5'],['1 Peter',5,'7'],
    ['1 John',1,'9'],['1 John',4,'19'],['Revelation',21,'4']
];

function todaysPick() {
    var now = new Date();
    var start = Date.UTC(now.getFullYear(), 0, 0);
    var dayOfYear = Math.floor((Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) - start) / 86400000);
    return dailyVerses[(dayOfYear + now.getFullYear() * 7) % dailyVerses.length];
}

var mpbcVerseBooks = {
    'Numbers': ['NUM', 'OT'], 'Deuteronomy': ['DEU', 'OT'], 'Joshua': ['JOS', 'OT'], 'Psalms': ['PSA', 'OT'],
    'Proverbs': ['PRO', 'OT'], 'Isaiah': ['ISA', 'OT'], 'Jeremiah': ['JER', 'OT'], 'Lamentations': ['LAM', 'OT'],
    'Micah': ['MIC', 'OT'], 'Nahum': ['NAM', 'OT'], 'Zephaniah': ['ZEP', 'OT'], 'Matthew': ['MAT', 'NT'],
    'Mark': ['MRK', 'NT'], 'Luke': ['LUK', 'NT'], 'John': ['JHN', 'NT'], 'Romans': ['ROM', 'NT'],
    '1 Corinthians': ['1CO', 'NT'], '2 Corinthians': ['2CO', 'NT'], 'Galatians': ['GAL', 'NT'], 'Ephesians': ['EPH', 'NT'],
    'Philippians': ['PHP', 'NT'], 'Colossians': ['COL', 'NT'], '2 Timothy': ['2TI', 'NT'], 'Hebrews': ['HEB', 'NT'],
    'James': ['JAS', 'NT'], '1 Peter': ['1PE', 'NT'], '1 John': ['1JN', 'NT'], 'Revelation': ['REV', 'NT']
};

/* Resolves to { text, reference, abbr, chapter } for today's verse. */
function mpbcFetchVerse() {
    var pick = todaysPick();
    var book = mpbcVerseBooks[pick[0]];
    var url = 'https://raw.githubusercontent.com/bobuk/holybooks/master/EN/' + book[1] + '/' + book[0] + '/ESV.json';
    return fetch(url).then(function (r) {
        if (!r.ok) throw new Error('Failed to fetch book');
        return r.json();
    }).then(function (data) {
        var chapter = data.text && data.text[pick[1] - 1];
        if (!chapter || !chapter.text) throw new Error('Chapter not found');
        var parts = pick[2].split('-').map(Number);
        var from = parts[0], to = parts[1] || parts[0];
        var lines = chapter.text.filter(function (v) {
            var n = parseInt(String(v.ID), 10);
            return n >= from && n <= to;
        });
        if (!lines.length) throw new Error('Verse not found');
        return {
            text: (function (t) { return t.charAt(0).toUpperCase() + t.slice(1); })(lines.map(function (v) { return v.text.trim(); }).join(' ')),
            reference: pick[0] + ' ' + pick[1] + ':' + pick[2],
            abbr: book[0],
            chapter: pick[1]
        };
    });
}
