import { StyleSheet } from 'react-native';
import { Dimensions } from 'react-native';

const { width } = Dimensions.get('window');
export const CARD_WIDTH = width * 0.92 - 32;
export const IMAGE_HEIGHT = 360;


export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    justifyContent: 'center',
    alignItems: 'center',
  },

  previewContainer: {
    flex: 1,
    marginHorizontal: 20,
    marginTop: 50,
    marginBottom: 40,
    backgroundColor: '#FFFFFF',
    borderRadius: 28,
    borderWidth: 3,
    borderColor: '#E5E7EB',
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  galleryContainer: {
    width: CARD_WIDTH,
    height: IMAGE_HEIGHT,
    borderRadius: 16,
    overflow: 'hidden',
  },
  galleryImage: {
    width: CARD_WIDTH,
    height: IMAGE_HEIGHT,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },

  title: {
    fontSize: 22,
    fontWeight: '600',
    color: '#111827',
  },

  closeButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#F2F2F7',
    justifyContent: 'center',
    alignItems: 'center',
  },

  closeIcon: {
    fontSize: 16,
    color: '#1C1C1E',
  },

  imageWrapper: {
    borderRadius: 16,
    overflow: 'hidden',
  },

  image: {
    height: 360,
  },

  fileName: {
    marginTop: 10,
    textAlign: 'center',
    fontSize: 14,
    color: '#6B7280',
  },

  pagination: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  footerButtonWrapper: {
    position: 'absolute',
    right: 1,
    bottom: 0,
  },



  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#D1D5DB',
    marginHorizontal: 4,
  },

  activeDot: {
    backgroundColor: '#374151',
  },



  selectButton: {
    height: 40,
    paddingHorizontal: 20,
    borderRadius: 20,
    backgroundColor: '#0A84FF',
    justifyContent: 'center',
    alignItems: 'center',
  },

  selectText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },

  deleteButton: {
    height: 40,
    paddingHorizontal: 20,
    borderRadius: 20,
    backgroundColor: '#FEE2E2',
    justifyContent: 'center',
    alignItems: 'center',
  },

  deleteText: {
    color: '#DC2626',
    fontSize: 15,
    fontWeight: '600',
  },
  dragHandleWrapper: {
    alignItems: 'center',
    marginBottom: 8,
  },

  dragHandle: {
    width: 36,
    height: 5,
    borderRadius: 3,
    backgroundColor: '#D1D5DB',
  },
  footerAbsolute: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
});
