export default function Entry(prop) {
    return (

        <article class="journal-entry">
        
        <div class="main-image-container">
            <img 
                class="main-image"
                src={prop.img?.src}
                alt={prop.img?.alt}
            />
        </div>

        <div class="content">
            
            <div class="location-row">
                <img 
                    class="location-icon"
                    src="https://img.icons8.com/?size=100&id=13800&format=png&color=000000"
                    alt="location"
                />
                <span class="location-name">{prop.location}</span>
                <a 
                    class="google-maps-link"
                    href={prop.link}
                    target="_blank"
                >
                    View on Google Maps
                </a>
            </div>

            <h2>{prop.location}</h2>

            <p class="entry-date">
                {prop.date}
            </p>

            <p class="description">
                {prop.description}
            </p>

        </div>

    </article>

        
    )
}