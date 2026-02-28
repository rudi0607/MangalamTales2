# TODO: AI-Powered Wedding & Greeting Card Generation

## Overview
Integrate generative AI (OpenAI DALL-E) to create custom wedding/greeting cards by applying user photos to professional templates, making them highly appealing for purchase.

## Tasks

### Backend Changes
- [ ] Install OpenAI SDK (`npm install openai`)
- [ ] Create AI service for card generation (`backend/services/aiCardService.js`)
- [ ] Add environment variable for OpenAI API key
- [ ] Update `cardController.js` to handle AI card generation endpoint
- [ ] Add route for AI card generation (`/api/cards/generate-ai`)

### Frontend Changes
- [ ] Update `cardService.js` to include AI generation method
- [ ] Modify `CardCreator.js` to add AI generation option
- [ ] Add photo upload functionality for AI input
- [ ] Add preview for generated AI card
- [ ] Update UI to show AI-generated cards alongside templates

### Features to Implement
- [ ] Photo upload for couple/bride/groom
- [ ] Template selection (wedding themes, greeting styles)
- [ ] AI prompt generation based on user inputs
- [ ] Card preview with generated image
- [ ] Option to customize text overlays
- [ ] Save generated card to cart/order

### Testing
- [ ] Test AI generation with sample photos
- [ ] Verify card quality and appeal
- [ ] Test integration with existing order flow
