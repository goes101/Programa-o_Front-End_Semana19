import { takeEvery, delay } from 'redux-saga/effects';
import { addTodo } from './todosSlice';

function* logAddTodo(action) {
  console.log(
    `%c [SAGA] Tarefa adicionada com sucesso: "${action.payload}"`,
    'color: green; font-weight: bold;'
  );
  yield delay(500);
  console.log('[SAGA] Log finalizado.');
}

export function* watchAddTodo() {
  yield takeEvery(addTodo.type, logAddTodo);
}