export const validateFile = (file) => {
  const validTypes = ['audio/mpeg', 'audio/wav', 'audio/mp3', 'audio/ogg', 'audio/m4a', 'video/mp4', 'video/webm', 'video/quicktime'];
  const fileExtension = file.name.split('.').pop().toLowerCase();
  const isValidType = validTypes.some(type => file.type.includes(type.split('/')[1])) || 
                        ['mp3', 'wav', 'ogg', 'm4a', 'mp4', 'webm', 'mov'].includes(fileExtension);
  const isVideo = file.type.startsWith('video/') || ['mp4', 'webm', 'mov'].includes(fileExtension);
  const isAudio = !isVideo && isValidType;
  
  return { 
    isValid: isValidType, 
    isVideo,
    isAudio 
  };
};