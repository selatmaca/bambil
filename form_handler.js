document.addEventListener('DOMContentLoaded', function () {
    const addRefereeForm = document.getElementById('addRefereeForm');

    if (addRefereeForm) {
        addRefereeForm.addEventListener('submit', function (event) {
            event.preventDefault(); // Prevent default form submission

            // Get form values
            const lisansNo = document.getElementById('lisans_no').value.trim();
            const adSoyad = document.getElementById('ad_soyad').value.trim();
            const tcNo = document.getElementById('tc_no').value.trim();
            const ili = document.getElementById('ili').value.trim();
            const klasmani = document.getElementById('klasmani').value;

            // Validate License No
            if (!lisansNo) {
                alert('Lisans No boş bırakılamaz!');
                return;
            }

            // Validate Name Surname
            if (!adSoyad) {
                alert('Ad Soyad boş bırakılamaz!');
                return;
            }

            // Validate TC No
            if (!/^\d{11}$/.test(tcNo)) {
                alert('TC No 11 haneli ve sadece rakamlardan oluşmalıdır!');
                return;
            }
            
            // Validate City (İli) - Basic check, can be expanded
            if (!ili) {
                alert('İli boş bırakılamaz!');
                return;
            }


            // Store referee data
            let referees = JSON.parse(localStorage.getItem('referees')) || [];
            
            // Check for duplicate TC No or Lisans No
            if (referees.some(ref => ref.tcNo === tcNo)) {
                alert('Bu TC No zaten kayıtlı!');
                return;
            }
            if (referees.some(ref => ref.lisansNo === lisansNo)) {
                alert('Bu Lisans No zaten kayıtlı!');
                return;
            }

            const newReferee = {
                lisansNo: lisansNo,
                adSoyad: adSoyad,
                tcNo: tcNo,
                ili: ili,
                klasmani: klasmani
            };

            referees.push(newReferee);
            localStorage.setItem('referees', JSON.stringify(referees));

            alert('Hakem başarıyla kaydedildi!');

            // Optionally, clear form fields
            addRefereeForm.reset();
            // Or manually:
            // document.getElementById('lisans_no').value = '';
            // document.getElementById('ad_soyad').value = '';
            // document.getElementById('tc_no').value = '';
            // document.getElementById('ili').value = '';
            // document.getElementById('klasmani').selectedIndex = 0; // Reset select to the first option
        });
    } else {
        console.error('Form with ID "addRefereeForm" not found.');
    }
});
