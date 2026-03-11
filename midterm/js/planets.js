// API: 
// https://api.visibleplanets.dev/v3?latitude=12&longitude=-981

// Card Template:
    // <div class="entry" id="">
    // 	<figure>
    //         <img src="" alt="" />
    // 	<figcaption></figcaption>
    // 	</figure>
    // </div>

$(document).ready(function() {
    var bootstrapButton = $.fn.button.noConflict(); 
	$.fn.bootstrapBtn = bootstrapButton;

    
        //1. Initiaize the Dialog box and hide it by default.
        $("#dialog").dialog({
            autoOpen: false, 
            width: 400
        });
    
        //2. Fetch the data from the API endpoint
        $.ajax({
        url: "./data/planets.json", // Make sure this is pointing to your local file for now
        method: "GET",
       
        success: function(response) {
            
            // Let's print the response to the console to prove we got it!
            console.log("Data successfully received:", response);
            
            // The API returns the array inside a property called 'data'
            let planetsArray = response.data;

            // Make sure the array exists before trying to loop
            if (!planetsArray) {
                console.log("Uh oh, planetsArray is undefined! The data structure might be wrong.");
                return; 
            }

            // 3. Loop through the array and create HTML elements
            $.each(planetsArray, function(index, planet) {
                
                let planetName = planet.name;
                let imagePath = "./images/" + planetName.toLowerCase() + ".png";

                let cardHtml = `
                    <div class="entry" id="${index}">
                        <figure>
                            <img src="${imagePath}" alt="${planetName}" />
                            <figcaption>${planetName}</figcaption>
                        </figure>
                    </div>
                `;

                // Append the new card to the wrapper div
                $(".wrapper").append(cardHtml);
            });

            // (Your click event code stays exactly the same down here)
            $(".wrapper").on("click", ".entry", function() {
                let clickedIndex = $(this).attr("id");
                let selectedPlanet = planetsArray[clickedIndex];

                $("#dialog .name").text(selectedPlanet.name);
                $("#dialog .constellation").text(selectedPlanet.constellation);
                $("#dialog .altitude").text(selectedPlanet.altitude);
                $("#dialog .azimuth").text(selectedPlanet.azimuth);

                $("#dialog").dialog("open");
            });
        },
        error: function(error) {
            console.log("Error fetching data:", error);
        }
    });
});