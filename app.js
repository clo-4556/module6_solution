(function () {
    
    angular.module('LunchCheck', []).controller('LunchCheckController',LunchCheckController); 
    LunchCheckController.$inject = ['$scope']; 

    function LunchCheckController($scope) {
        $scope.items = ''; 
        $scope.message = ''; 
        $scope.messageStatus = ''; 

        $scope.checkLunch = function() {
            if (!$scope.items) {
                $scope.message = 'Please enter data first'; 
                $scope.messageStatus = 'error'; 
                return; 
            }
        
            var items = $scope.items.split(',');

            if (items.length <= 3) {
                $scope.message = "Enjoy!"; 
                $scope.messageStatus = "valid"; 
            } else {
                $scope.message = "Too much!"; 
                $scope.messageStatus = "valid"; 
            }
        }
    
    }
})(); 