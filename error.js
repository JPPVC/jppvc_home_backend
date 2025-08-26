
//info taken directly from their API docs
function digitalOceanHttprequestMap(status) {
	
	if (status > 200 && status < 400) {
		//ok
		return {msg: 'OK', id :0};
	} else if (status > 400 && status < 500) {
		//request error
		return {msg : 'REQUEST ERROR', id: -1};
	} else if (status > 500) {
		//server side error
		return {msg: 'SERVER SIDE ERROR', id: -2}
	}
	throw new Error('UNDEFINED REQUEST STATUS')
}
