const btnEl = document.getElementById("btn");
const errorMessageEl = document.getElementById("errormessage");
const galleryEl = document.getElementById("gallery");

async function fetchImage() {
    const inputValue = document.getElementById("input").value;

    if (inputValue > 10 || inputValue < 1) {
        errorMessageEl.style.display = "block";
        errorMessageEl.innerText = "Number should be between 1 and 10";
        return;
    }

    let imgs = "";

    try {
        btnEl.style.display = "none";
        const loading = '<img src="photo.svg" />';
        galleryEl.innerHTML = loading;
        galleryEl.style.display = "block";

        const response = await fetch(
            `https://api.unsplash.com/photos?per_page=${inputValue}&page=${Math.round(
                Math.random() * 1000
            )}&client_id=B8S3zB8gCPVCvzpAhCRdfXg_aki8PZM_q5pAyzDUvlc`
        );
        
        if (!response.ok) {
            throw new Error("Failed to fetch images from Unsplash API");
        }

        const data = await response.json();

        if (Array.isArray(data)) {
            data.forEach((pic) => {
                imgs += `
                <div class="gallery-item">
                    <img src="${pic.urls.small}" alt="image"/>
                    <button class="save-btn" data-url="${pic.urls.regular}" data-id="${pic.id}">
                        <i class="fa-solid fa-download"></i> Save
                    </button>
                </div>
                `;
            });
            galleryEl.innerHTML = imgs;
            errorMessageEl.style.display = "none";
        } else {
            throw new Error("Invalid response format from Unsplash API");
        }
    } catch (error) {
        console.error(error);
        errorMessageEl.style.display = "block";
        errorMessageEl.innerHTML = "An error happened, try again later";
        galleryEl.style.display = "none";
    } finally {
        btnEl.style.display = "block";
    }
}

btnEl.addEventListener("click", fetchImage);

// Handle image downloading / saving
galleryEl.addEventListener("click", async (e) => {
    const saveBtn = e.target.closest(".save-btn");
    if (!saveBtn) return;

    const url = saveBtn.getAttribute("data-url");
    const id = saveBtn.getAttribute("data-id");

    if (saveBtn.disabled) return;

    try {
        saveBtn.disabled = true;
        saveBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Saving...';

        const response = await fetch(url);
        if (!response.ok) throw new Error("Download failed");

        const blob = await response.blob();
        const blobUrl = URL.createObjectURL(blob);

        const link = document.createElement("a");
        link.href = blobUrl;
        link.download = `photo-${id}.jpg`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(blobUrl);

        saveBtn.innerHTML = '<i class="fa-solid fa-check"></i> Saved!';
        setTimeout(() => {
            saveBtn.innerHTML = '<i class="fa-solid fa-download"></i> Save';
            saveBtn.disabled = false;
        }, 2000);
    } catch (error) {
        console.error(error);
        saveBtn.innerHTML = '<i class="fa-solid fa-triangle-exclamation"></i> Error';
        setTimeout(() => {
            saveBtn.innerHTML = '<i class="fa-solid fa-download"></i> Save';
            saveBtn.disabled = false;
        }, 2000);
    }
});