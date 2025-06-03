document.addEventListener('DOMContentLoaded', function () {
    const refereeTableBody = document.getElementById('refereeTableBody');
    const cityFilter = document.getElementById('cityFilter');
    const classificationFilter = document.getElementById('classificationFilter');
    const filterButton = document.getElementById('filterButton');

    // Function to populate the referee table
    function populateRefereeTable(refereeArray) {
        if (!refereeTableBody) {
            console.error('Referee table body not found!');
            return;
        }
        refereeTableBody.innerHTML = ''; // Clear existing rows

        if (refereeArray.length === 0) {
            const row = refereeTableBody.insertRow();
            const cell = row.insertCell(0);
            cell.colSpan = 5; // Span across all columns
            cell.textContent = 'Kayıtlı hakem bulunamadı.';
            cell.style.textAlign = 'center';
            return;
        }

        refereeArray.forEach(referee => {
            const row = refereeTableBody.insertRow();
            row.insertCell().textContent = referee.lisansNo;
            row.insertCell().textContent = referee.adSoyad;
            row.insertCell().textContent = referee.tcNo;
            row.insertCell().textContent = referee.ili;
            row.insertCell().textContent = referee.klasmani;
        });
    }

    // Function to populate the city filter dropdown
    function populateCityFilter(referees) {
        if (!cityFilter) {
            console.error('City filter dropdown not found!');
            return;
        }
        const existingOptions = new Set(Array.from(cityFilter.options).map(opt => opt.value));
        
        const uniqueCities = new Set(referees.map(ref => ref.ili));
        
        uniqueCities.forEach(city => {
            if (city && !existingOptions.has(city)) { // Ensure city is not empty and not already added
                const option = document.createElement('option');
                option.value = city;
                option.textContent = city;
                cityFilter.appendChild(option);
            }
        });
    }

    // Initial data load and population
    let allReferees = JSON.parse(localStorage.getItem('referees')) || [];
    populateRefereeTable(allReferees);
    populateCityFilter(allReferees);

    // Event listener for the filter button
    if (filterButton) {
        filterButton.addEventListener('click', function () {
            const selectedCity = cityFilter.value;
            const selectedClassification = classificationFilter.value;
            
            allReferees = JSON.parse(localStorage.getItem('referees')) || []; // Re-fetch in case of updates

            let filteredReferees = allReferees;

            // Filter by city
            if (selectedCity) { // If a city is selected (not "Tüm İller" which has value "")
                filteredReferees = filteredReferees.filter(ref => ref.ili === selectedCity);
            }

            // Filter by classification
            if (selectedClassification !== "Tümü") {
                filteredReferees = filteredReferees.filter(ref => ref.klasmani === selectedClassification);
            }

            populateRefereeTable(filteredReferees);
        });
    } else {
        console.error('Filter button not found!');
    }
});
