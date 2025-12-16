const searchForm = document.querySelector("#search_submit");
const inter = document.querySelector(".inter");
const header_el = document.querySelector(".header");
const mobile_menu = document.querySelector(".mobil-menu");
const nav = document.querySelector("nav");
const navbar_links_items = document.querySelectorAll(".navbar-links li a");
const main = document.querySelector("main");

let mobiel_menu_open = false;

let options = {
  root: null,
  threshold: 0,
  rootMargin: "80px",
};

flatpickr(".date_input", {
  enableTime: false,
  dateFormat: "l J-M-Y",
  plugins: [new rangePlugin({ input: "#secondRangeInput" })],
});
const observer = new IntersectionObserver(function (entries, observer) {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) {
      header_el.classList.add("haeder-dark");
      return;
    }

    header_el.classList.remove("haeder-dark");
  });
}, options);

observer.observe(inter);

searchForm.addEventListener("click", (e) => {
  e.preventDefault();
});

//mobile menue
mobile_menu.addEventListener("click", () => {
  nav.classList.toggle("navbar-links__togle");
  mobile_menu.classList.toggle("open");
  mobiel_menu_open = !mobiel_menu_open;
});

main.addEventListener("click", () => {
  if (mobiel_menu_open) {
    nav.classList.toggle("navbar-links__togle");
    mobiel_menu_open = false;
  }
});

navbar_links_items.forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.toggle("navbar-links__togle");
    mobile_menu.classList.toggle("open");
    mobiel_menu_open = false;
  });
});


        const packages = [
            {
                title: "Golden Triangle Tour",
                image: "https://i0.wp.com/indiatravel.com/wp-content/uploads/2021/12/1.Agra_.jpg?fit=1024%2C768&ssl=1",
                description: "Experience India's most iconic destinations—Delhi, Agra, and Jaipur—in one thrilling journey. This classic India tour package includes visits to the majestic Taj Mahal, Amber Fort, and Qutub Minar. Enjoy comfortable hotels, guided city tours, and private transfers. Ideal for first-time travelers to India.",
                link: "#"
            },
            {
                title: "Kerala Tour Package",
                image: "https://i0.wp.com/indiatravel.com/wp-content/uploads/2021/12/1.Kerala.jpg?fit=1024%2C768&ssl=1",
                description: "Cruise through backwaters, relax in Munnar's tea gardens, and enjoy the cultural charm of Kochi and Alleppey. This Kerala holiday package includes houseboat stays, Ayurvedic massages, and scenic drives with local guides.",
                link: "#"
            },
            {
                title: "Rajasthan Tour Package",
                image: "https://i0.wp.com/indiatravel.com/wp-content/uploads/2021/12/1.Rajasthan.jpg?fit=1024%2C768&ssl=1",
                description: "Explore Jaipur, Udaipur, Jodhpur, and Jaisalmer. This Rajasthan tour offers royal palaces, camel rides, folk music, and luxury heritage hotels. Includes meals, local guides, and private transfers.",
                link: "#"
            },
            {
                title: "Varanasi Ayodhya Tour",
                image: "https://i0.wp.com/indiatravel.com/wp-content/uploads/2024/02/Varanasi-Ayodhya-Tour.jpg?fit=1024%2C768&ssl=1",
                description: "Witness spiritual India with holy ghats, Ganga aarti, and temples of Varanasi and Ayodhya. Includes cultural walks, heritage stays, and spiritual storytelling.",
                link: "#"
            },
            {
                title: "Gangtok Darjeeling Tour",
                image: "https://i0.wp.com/indiatravel.com/wp-content/uploads/2021/12/1.Darjeeling.jpg?fit=1024%2C768&ssl=1",
                description: "Explore the tea gardens of Darjeeling and the serene landscapes of Gangtok. This package offers hill-station charm, scenic toy train rides, monastery visits, and cozy hotel stays. Includes breakfast, transfers, and local sightseeing with expert guides.",
                link: "#"
            },
            {
                title: "Complete India Tour",
                image: "https://i0.wp.com/indiatravel.com/wp-content/uploads/2024/11/India-Tour-with-Complete-India-Tour-Itinerary.webp?fit=1024%2C768&ssl=1",
                description: "A grand journey through North, South, East, and West India. Covers heritage cities, temples, beaches, and hill stations. Fully guided with all accommodations, transport, and meals",
                link: "#"
            },
            {
                title: "Andaman Tour Package",
                image: "https://i0.wp.com/indiatravel.com/wp-content/uploads/2021/12/1.Andaman.jpg?fit=1024%2C768&ssl=1",
                description: "Discover India's island paradise. Visit Port Blair, Ross Island, and the pristine beaches of Havelock. Enjoy snorkeling, glass-bottom boat rides, and sun-kissed shores. This package includes beachfront stays, ferry transfers, and island tours.",
                link: "#"
            },
            {
                title: "Himachal Tour Package",
                image: "https://i0.wp.com/indiatravel.com/wp-content/uploads/2021/12/1.Himachal-Pradesh.jpg?fit=1024%2C768&ssl=1",
                description: "Discover the magic of Shimla, Manali, Dharamshala, and Dalhousie. Our Himachal tour package covers colonial architecture, mountain adventures, Tibetan monasteries, and riverside strolls. Includes deluxe hotels, private transport, and sightseeing tours.",
                link: "#"
            },
            {
                title: "Assam & Sundarban Tour",
                image: "https://i0.wp.com/indiatravel.com/wp-content/uploads/2021/12/1.Assam_.jpg?fit=1024%2C768&ssl=1",
                description: "Sail through the Brahmaputra and the mangrove forests of the Sunderbans. Witness unique wildlife, tribal cultures, and riverside temples. This luxury cruise package includes onboard meals, cabins, excursions, and naturalist guides.",
                link: "#"
            },
            {
                title: "Karnataka Tour Package",
                image: "https://i0.wp.com/indiatravel.com/wp-content/uploads/2022/04/karnataka-destination-imageee-1.jpg?fit=1024%2C768&ssl=1",
                description: "Explore the cultural treasures of Karnataka—Bangalore, Mysore, Hampi, and Coorg. This South India tour includes palaces, coffee plantations, ancient ruins, and wildlife. Includes 3–4 star accommodations, private transport, and guided tours",
                link: "#"
            },
            {
                title: "Ladakh Tour Package",
                image: "https://i0.wp.com/indiatravel.com/wp-content/uploads/2021/12/1.Ladakh.jpg?fit=1024%2C768&ssl=1",
                description: "Embark on a high-altitude adventure through Leh, Nubra Valley, and Pangong Lake. This Ladakh tour includes mountain passes, monasteries, homestays, and jeep safaris. Ideal for thrill-seekers and nature enthusiast",
                link: "#"
            },
            {
                title: "Buddhist Circuit Tour",
                image: "https://i0.wp.com/indiatravel.com/wp-content/uploads/2023/08/India-Travel-Package-Formats-2.webp?fit=1024%2C768&ssl=1",
                description: "A grand journey through North, South, East, and West India. Covers heritage cities, temples, beaches, and hill stations. Fully guided with all accommodations, transport, and meals.",
                link: "#"
            },
            {
                title: "Orissa Tribal Tour",
                image: "https://i0.wp.com/indiatravel.com/wp-content/uploads/2021/12/1.Orissa-Tribal.jpg?fit=1024%2C768&ssl=1",
                description: "Journey through the tribal regions of Odisha with visits to weekly markets, villages, and ancient temples. This offbeat India tour includes guided cultural experiences, transport, and hotel stays.",
                link: "#"
            },
            {
                title: "North & West India Tour",
                image: "https://i0.wp.com/indiatravel.com/wp-content/uploads/2023/09/Seven-Summit-6.webp?fit=1024%2C768&ssl=1",
                description: "Discover the cultural contrasts of North and West India—from Delhi and Rajasthan to Gujarat and Maharashtra. Covers forts, temples, festivals, and wildlife. Includes hotels, meals, and guided tours",
                link: "#"
            },
            {
                title: "Hemkund Sahib Trek",
                image: "https://i0.wp.com/indiatravel.com/wp-content/uploads/2024/06/India-Travel-1200-900.webp?fit=1024%2C768&ssl=1",
                description: "A scenic pilgrimage and trek in Uttarakhand. Includes visits to Sikh shrines and alpine meadows. Stay in guesthouses and camps, guided by local experts",
                link: "#"
            },
            {
                title: "Kaziranga Wildlife Tour",
                image: "https://i0.wp.com/indiatravel.com/wp-content/uploads/2024/09/Kaziranga-Nation-Park.webp?fit=1024%2C768&ssl=1",
                description: "Spot the one-horned rhino and other wildlife in Assam. Includes jungle safaris, lodge stays, and guided nature walks",
                link: "#"
            },
            {
                title: "Garhwal Kumaon Tour",
                image: "https://i0.wp.com/indiatravel.com/wp-content/uploads/2021/12/1.Garhwal-and-Kumaon.jpg?fit=1024%2C768&ssl=1",
                description: "Explore Uttarakhand's cultural heartland—Nainital, Ranikhet, Almora, and Auli. Perfect for nature lovers and culture seekers, this tour offers lakes, mountains, temples, and stunning views. Includes accommodations, transport, and guided excursions.",
                link: "#"
            },
            {
                title: "Kashmir Ladakh Tour",
                image: "https://i0.wp.com/indiatravel.com/wp-content/uploads/2021/12/1.Srinagar.jpg?fit=1024%2C768&ssl=1",
                description: "Experience the blend of Kashmir's beauty and Ladakh's mystique. Includes Shikara rides, Buddhist monasteries, and high-altitude lakes. Package includes stays in houseboats and hotels, with scenic drives.",
                link: "#"
            },
            {
                title: "Rajasthan Wildlife Tour",
                image: "https://i0.wp.com/indiatravel.com/wp-content/uploads/2023/08/India-Travel-Package-Formats-1.webp?fit=1024%2C768&ssl=1",
                description: "Track tigers in Ranthambore and birds in Bharatpur. This wildlife-focused package includes safaris, jungle lodges, and expert naturalist guides. Great for photography and nature lovers.",
                link: "#"
            },
            {
                title: "Wine Tour in India",
                image: "https://i0.wp.com/indiatravel.com/wp-content/uploads/2024/06/Wine-Tour-in-India.webp?fit=1024%2C768&ssl=1",
                description: "Tour India's top vineyards in Nashik and Karnataka. Includes tastings, winery visits, gourmet meals, and boutique stays. Ideal for wine enthusiasts and luxury travelers",
                link: "#"
            },
            {
                title: "Chardham Yatra Package",
                image: "https://i0.wp.com/indiatravel.com/wp-content/uploads/2025/01/Chardham-Yatra-Package-India-Travel.webp?fit=1024%2C768&ssl=1",
                description: "Visit the four sacred sites—Yamunotri, Gangotri, Kedarnath, and Badrinath. This pilgrimage includes transport, meals, stays, and spiritual guidance",
                link: "#"
            },
            {
                title: "Kerala Temple Tour",
                image: "https://i0.wp.com/indiatravel.com/wp-content/uploads/2025/06/Kerala-Temple-Tour-Special-Designed-Itinerary-for-Foreigners.webp?fit=400%2C300&ssl=1",
                description: "Explore Kerala's ancient temples and cultural rituals. Includes guided temple visits, Kathakali shows, and comfortable stays.",
                link: "#"
            },
            {
                title: "Dwarka Somnath Tour",
                image: "https://i0.wp.com/indiatravel.com/wp-content/uploads/2025/02/Dwarka-Somnath-India-travel.webp?fit=1024%2C768&ssl=1",
                description: "A spiritual tour to the famous temples of Gujarat. Includes heritage hotels, local guides, and temple visits",
                link: "#"
            },
            {
                title: "Culinary Tour in India",
                image: "https://i0.wp.com/indiatravel.com/wp-content/uploads/2023/09/India-Travel-Package-Formats-3-1-1.webp?fit=1024%2C768&ssl=1",
                description: "Savor India's flavors with cooking classes, spice markets, and food walks in Delhi, Jaipur, and Lucknow. Includes food tastings, chef interactions, and culinary experiences.",
                link: "#"
            },
            {
                title: "Golden Triangle with Udaipur",
                image: "https://i0.wp.com/indiatravel.com/wp-content/uploads/2025/05/Golden-Traingle-Tour-with-Udaipur.jpg?fit=400%2C300&ssl=1",
                description: "Discover India's royal past from Delhi, Agra, and Jaipur to the romantic city of Udaipur. Visit lakeside palaces, forts, and vibrant markets. Includes luxury accommodations, cultural experiences, and all ground transport",
                link: "#"
            },
            {
                title: "Golden Triangle with Goa",
                image: "https://i0.wp.com/indiatravel.com/wp-content/uploads/2021/12/1.Goa_.jpg?fit=1024%2C768&ssl=1",
                description: "This vibrant tour blends the historical charm of the Golden Triangle with the sun-soaked beaches of Goa. After exploring Delhi, Agra, and Jaipur, unwind with a coastal retreat. Package includes beach resorts, heritage sightseeing, and cultural experiences",
                link: "#"
            },
            {
                title: "Golden Triangle with Amritsar",
                image: "https://i0.wp.com/indiatravel.com/wp-content/uploads/2021/12/1.Amritsar.jpg?fit=1024%2C768&ssl=1",
                description: "Combine India's iconic Golden Triangle—Delhi, Agra, Jaipur—with the spiritual city of Amritsar. Visit the Golden Temple, Wagah Border ceremony, Taj Mahal, and Amber Fort. Enjoy luxury stays, guided tours, and private transportation",
                link: "#"
            },
            {
                title: "Golden Triangle with Varanasi",
                image: "https://i0.wp.com/indiatravel.com/wp-content/uploads/2021/12/1.Varanasi.jpg?fit=1024%2C768&ssl=1",
                description: "Spirituality meets heritage in this unique journey. Visit the Taj Mahal, Jaipur's palaces, and then head to Varanasi for evening Ganga Aarti and sunrise boat rides. Includes hotel stays, intercity transfers, and guided experiences",
                link: "#"
            },
            {
                title: "Golden Triangle with Shimla",
                image: "https://i0.wp.com/indiatravel.com/wp-content/uploads/2021/12/1.Shimla.jpg?fit=1024%2C768&ssl=1",
                description: "Enjoy the best of heritage and hills. Explore Delhi, Agra, and Jaipur's royal past before escaping to the scenic hill station of Shimla. Includes stays in heritage hotels, private transfers, and mountain sightseeing tours",
                link: "#"
            },
            {
                title: "Gaumukh Tapovan Trek",
                image: "https://i0.wp.com/indiatravel.com/wp-content/uploads/2023/10/Gaumukh-and-Tapovan-Trek.webp?fit=1024%2C768&ssl=1",
                description: "Trek to the origin of the Ganges at Gaumukh and the high-altitude meadows of Tapovan. This adventure includes camping, guides, permits, and support staff.",
                link: "#"
            },
            {
                title: "Meghalaya Tour Package",
                image: "https://i0.wp.com/indiatravel.com/wp-content/uploads/2025/07/Meghalaya-Tour-Packages.webp?fit=400%2C300&ssl=1",
                description: "Discover Shillong, Cherrapunji, Living Root Bridges, Dawki, Mawlynnong, and Nokrek National Park. Adventure, culture & nature in one unforgettable journey.",
                link: "#"
            },
            {
                title: "Golden Triangle with Maharaja Express",
                image: "https://i0.wp.com/indiatravel.com/wp-content/uploads/2025/07/Golden-Triangle-with-Maharaja-Express.webp?fit=400%2C300&ssl=1",
                description: "Experience India's iconic Golden Triangle – Delhi, Agra, and Jaipur – in royal style aboard the Maharajas' Express. Enjoy luxury travel, heritage sites, jungle safaris, and cultural experiences.",
                link: "#"
            },
            {
                title: "Panj Takht Sahib Tour",
                image: "https://i0.wp.com/indiatravel.com/wp-content/uploads/2025/09/Panj-Takht-Sahib-Tour-Package.webp?fit=400%2C300&ssl=1",
                description: "The Panj Takht Sahib, the Five Thrones of Sikhism, are the holiest seats of Sikh authority and spirituality. Visiting all 5 Takhts is a sacred pilgrimage for every Sikh.",
                link: "#"
            },
            {
                title: "Nagaland Cultural Tour",
                image: "https://i0.wp.com/indiatravel.com/wp-content/uploads/2025/10/Nagaland-Cultural-Tribe-Tour.png?fit=400%2C300&ssl=1",
                description: "Discover Nagaland's rich tribal heritage. Visit villages, meet locals, explore culture, crafts & festivals on an authentic Nagaland Cultural Tour.",
                link: "#"
            },
            {
                title: "South India Tour",
                image: "https://i0.wp.com/indiatravel.com/wp-content/uploads/2025/12/South-India-Tour.jpg?fit=400%2C300&ssl=1",
                description: "A perfect South India journey through ancient temples, coastal towns, wildlife, and the serene Kerala backwaters.",
                link: "#"
            }
        ];

        const packageGrid = document.getElementById('packageGrid');

        packages.forEach(pkg => {
            const col = document.createElement('div');
            col.className = 'col-md-6 col-lg-4';
            col.innerHTML = `
                <div class="package-card">
                    <img src="${pkg.image}" alt="${pkg.title}" class="package-image">
                    <div class="package-content">
                        <h3 class="package-title">${pkg.title}</h3>
                        <p class="package-description">${pkg.description}</p>
                        <a href="${pkg.link}" class="package-link">View Details <i class="fas fa-arrow-right"></i></a>
                    </div>
                </div>
            `;
            packageGrid.appendChild(col);
        });

        // Smooth scroll for navigation links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                }
            });
        });
  