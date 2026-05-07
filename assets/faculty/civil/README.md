# Civil Engineering Faculty Images

## Image Requirements

All faculty images should be:
- **Format**: JPG or PNG
- **Dimensions**: 400x500 pixels (recommended)
- **Aspect Ratio**: 4:5 (portrait)
- **File Size**: Under 200KB for optimal web performance
- **Background**: Professional, preferably solid or minimal

## Naming Convention

Images must follow this exact naming pattern:
```
firstname-lastname.jpg
```

Examples:
- `prajakta-walke.jpg` (Mrs. Prajakta Y. Walke)
- `achal-bhoyar.jpg` (Ms. Achal S. Bhoyar)
- `pranay-deogade.jpg` (Prof. Pranay Pramod Deogade)

## Required Images

1. `prajakta-walke.jpg` - Mrs. Prajakta Y. Walke
2. `achal-bhoyar.jpg` - Ms. Achal S. Bhoyar
3. `pranay-deogade.jpg` - Prof. Pranay Pramod Deogade
4. `abhijeet-moghe.jpg` - Prof. Abhijeet B. Moghe
5. `amol-bansod.jpg` - Mr. Amol R. Bansod
6. `sagar-raut.jpg` - Prof. Sagar Ratnakar Raut
7. `vikas-bankar.jpg` - Prof. Vikas R. Bankar
8. `ritesh-raut.jpg` - Prof. Ritesh J. Raut

## Image Extraction from PDF

To extract images from the Civil Engineering faculty PDF:

### Method 1: Using Preview (macOS)
1. Open the PDF in Preview
2. Select each faculty photo
3. Copy (Cmd+C) and paste into a new image file
4. Crop to remove text and whitespace
5. Resize to 400x500 pixels
6. Save with the correct filename

### Method 2: Using Adobe Acrobat
1. Open PDF in Adobe Acrobat
2. Tools → Export PDF → Image → JPEG
3. Extract all images
4. Crop and resize each image
5. Rename according to the naming convention

### Method 3: Using Python (Automated)
```python
# Install required packages
pip install PyMuPDF Pillow

# Run extraction script
python extract_faculty_images.py
```

## Fallback Handling

If an image is missing, the website will display a default faculty icon:
```html
<img src="assets/faculty/civil/firstname-lastname.jpg" 
     onerror="this.src='assets/default-faculty.jpg'" 
     alt="Faculty Name">
```

## Image Optimization

After adding images, optimize them:
```bash
# Using ImageMagick
mogrify -resize 400x500^ -gravity center -extent 400x500 -quality 85 *.jpg

# Using online tools
- TinyPNG (https://tinypng.com/)
- Squoosh (https://squoosh.app/)
```

## Status

- [ ] Extract images from PDF
- [ ] Crop and resize images
- [ ] Rename according to convention
- [ ] Optimize file sizes
- [ ] Test on website
- [ ] Verify fallback handling
