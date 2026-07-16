import { useState } from 'react';
import { Modal, View, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import SingleComment from './SingleComment';
import PostHeader from './PostHeader';
import CustomButton from './CustomButton';
import Input from './Input';

const CommentsModal = ({ visible, onClose, owner, postDate, comments, description, onSubmit}) => {
  const [comment, setComment] = useState('');
  const [error, setError] = useState('');

  const isFilled = !!comment.trim();

  const handleSubmit = async() => {
    try {
      await onSubmit(comment);
      setComment('');
      setError('');
    } catch (err) {
      setError(err.message);
    }
  }
  return (
  <Modal animationType="slide" transparent visible={visible} onRequestClose={onClose} >
      <TouchableOpacity style={styles.centeredView} activeOpacity={1} onPress={onClose}>
        <View style={styles.modalView} onStartShouldSetResponder={() => true}>
          <View style={styles.dragHandler}/>
          <View style={styles.postData}>
            <PostHeader postUser={owner} postDate={postDate}> </PostHeader>
          </View>
          <ScrollView style={styles.commentsContainer}>
            <SingleComment user={owner} body={description} isPostOwner={true}/> 
              {comments.map((commentData) => (
                <SingleComment key={commentData.id} user={commentData.user} body={commentData.body}/>
                ))}
          </ScrollView>
          <View style={styles.commentInputContainer}>
            <Input style={styles.textInput} 
              placeholder="Agrega un comentario" 
              value={comment} 
              onChange={setComment}
              error={error}
              multiline
              />
              <CustomButton text='Publicar' onPress={handleSubmit} disabled={!isFilled}/>
          </View>
        </View>
      </TouchableOpacity>
    </Modal>
  );

};

const styles = StyleSheet.create({
  centeredView: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: "rgba(0,0,0,0.2)"
  },
  modalView: {
    height: '80%', 
    backgroundColor: 'white',
    borderTopLeftRadius: 60,
    borderTopRightRadius: 60,
    paddingTop: 20,
    paddingHorizontal: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
  },
  dragHandler: {
    width: 85,
    height: 6,
    backgroundColor: '#EDEDED',
    borderRadius: 3,
    alignSelf: 'center',
    marginVertical: 3,
  },
  postData:{
    paddingTop: 20,
    paddingBottom: 12,
    borderColor: '#dbdbdb',
    borderBottomWidth: 0.8,
  },
  commentsContainer: {
    flex: 1, 
    paddingHorizontal: 10,
  },
  commentInputContainer: {
    borderTopColor: '#dbdbdb',
    borderTopWidth: 0.8,
    paddingVertical: 10,
    flexDirection: 'column',
  },
  textInput: {
    borderColor: "#dbdbdb",
    borderWidth: 0.8,
    borderRadius: 6,
    padding: 10,
    height: 80,
    width: '100%', 
    marginBottom: 6,
    textAlignVertical: 'top',
    textAlign: 'left', 
  }
});

export default CommentsModal;