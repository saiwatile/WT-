# Electrical Engineering Faculty Images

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
- `vijay-neve.jpg` (Dr. Vijay G. Neve)
- `manoj-chokande.jpg` (Mr. Manoj P. Chokande)
- `manjusha-hedau.jpg` (Prof. Manjusha D. Hedau)

## Required Images

1. `vijay-neve.jpg` - Dr. Vijay G. Neve (HOD)
2. `manoj-chokande.jpg` - Mr. Manoj P. Chokande
3. `manjusha-hedau.jpg` - Prof. Manjusha D. Hedau
4. `bhagyashri-sulbhewar.jpg` - Prof. Bhagyashri D. Sulbhewar
5. `sneha-khodke.jpg` - Prof. Sneha K. Khodke
6. `pravin-wankhade.jpg` - Prof. Pravin S. Wankhade
7. `priyanka-kadam.jpg` - Prof. Priyanka H. Kadam
8. `dipak-charde.jpg` - Prof. Dipak P. Charde
9. `ekeshwari-rangari.jpg` - Prof. Ekeshwari A. Rangari
10. `salila-jena.jpg` - Prof. Salila M. Jena

## Image Extraction from PDF

To extract images from the Electrical Engineering faculty PDF:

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
<img src="assets/faculty/electrical/firstname-lastname.jpg" 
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
