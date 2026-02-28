# Avatar Generation Integration Plan

## Information Gathered
- AvatarGAN is a DC-GAN implementation for generating cartoon avatars using TensorFlow/Keras.
- The notebook (AvatarGAN.ipynb) trains the model on Cartoon Set dataset and saves the generator model.
- User model has an `avatar` field (default: 'default-avatar.png').
- Profile page displays an Avatar component with user's initial letter.
- Backend has upload functionality using multer for portfolio images.
- Auth service includes updateProfile method for updating user details.

## Plan
1. **Create Avatar Controller** (`backend/controllers/avatarController.js`)
   - Implement generateAvatar function that calls Python script to generate image
   - Save generated image to public/uploads/avatars/
   - Update user's avatar field with the new image URL

2. **Create Python Avatar Generator** (`avatar_generator/avatar_generator.py`)
   - Load the trained GAN generator model (face_generator_50.h5)
   - Generate a single avatar image from random noise
   - Save the image as PNG

3. **Update Auth Routes** (`backend/routes/auth.js`)
   - Add POST /generate-avatar route protected by auth middleware

4. **Update Auth Controller** (`backend/controllers/authController.js`)
   - Import and use generateAvatar from avatarController

5. **Update Frontend Profile Page** (`frontend/src/pages/auth/Profile.js`)
   - Add "Generate Avatar" button
   - Call generate avatar API on click
   - Update displayed avatar with new generated image

## Dependent Files to Edit
- `backend/controllers/avatarController.js` (new)
- `backend/controllers/authController.js` (add generateAvatar import and route handler)
- `backend/routes/auth.js` (add generate-avatar route)
- `avatar_generator/avatar_generator.py` (new)
- `frontend/src/pages/auth/Profile.js` (add generate avatar button and API call)
- `frontend/src/services/authService.js` (add generateAvatar method)

## Followup Steps
1. Train the GAN model using AvatarGAN.ipynb (requires dataset download and GPU for efficient training)
2. Install Python dependencies: tensorflow, pillow, numpy
3. Create public/uploads/avatars/ directory
4. Test avatar generation endpoint
5. Update frontend to handle avatar display properly
