import axios from 'axios';
import {Platform} from 'react-native';
import constants from './constants';

export async function postApi(url, body, header) {
  let headerBody = {};
  headerBody.Accept = header.Accept;
  headerBody[`Content-Type`] = header.contenttype;
  header.token != null
    ? (headerBody.Authorization = 'Bearer ' + header.token)
    : null;

  const response = await axios({
    method: 'POST',
    baseURL: constants.BASE_URL,
    url: url,
    data: body,
    headers: headerBody,
  });
  return response;
}

export async function getApi(url, header) {
  let headerBody = {};
  headerBody.Accept = header.Accept;
  headerBody[`Content-Type`] = header.contenttype;
  header.token != null
    ? (headerBody.Authorization = 'Bearer ' + header.token)
    : null;
    
  const response = await axios({
    method: 'GET',
    baseURL: constants.BASE_URL,
    url: url,
    headers: headerBody,
  });
  return response;
}


export async function deleteApi(url, header) {
  let headerBody = {};
  headerBody.Accept = header.Accept;
  headerBody[`Content-Type`] = header.contenttype;
  header.token != null
    ? (headerBody.Authorization = 'Bearer ' + header.token)
    : null;
    
  const response = await axios({
    method: 'DELETE',
    baseURL: constants.BASE_URL,
    url: url,
    headers: headerBody,
  });
  return response;
}